// Service Worker for MS Construction Website
// Optimized caching strategy for better performance

const CACHE_NAME = 'ms-construction-v1.2';
const STATIC_CACHE = 'ms-construction-static-v1.2';
const DYNAMIC_CACHE = 'ms-construction-dynamic-v1.2';

// Files to cache immediately
const STATIC_FILES = [
    '/',
    '/index.html',
    '/styles.css',
    '/script.js',
    '/performance-optimization.js',
    '/Logo Ms Constructions.png',
    '/A Propos .png',
    '/construction-neuve-marmande.html',
    '/renovation-maconnerie-47.html',
    '/terrasses-dallages-marmande.html',
    '/mentions-legales.html',
    '/politique-confidentialite.html',
    '/robots.txt',
    '/sitemap.xml'
];

// External resources to cache
const EXTERNAL_RESOURCES = [
    'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
];

// Install event - Cache static files
self.addEventListener('install', event => {
    console.log('[SW] Installing Service Worker');
    
    event.waitUntil(
        Promise.all([
            // Cache static files
            caches.open(STATIC_CACHE).then(cache => {
                console.log('[SW] Caching static files');
                return cache.addAll(STATIC_FILES);
            }),
            // Cache external resources
            caches.open(STATIC_CACHE).then(cache => {
                console.log('[SW] Caching external resources');
                return cache.addAll(EXTERNAL_RESOURCES);
            })
        ]).then(() => {
            console.log('[SW] Installation complete');
            return self.skipWaiting();
        })
    );
});

// Activate event - Clean up old caches
self.addEventListener('activate', event => {
    console.log('[SW] Activating Service Worker');
    
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    // Delete old caches
                    if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE) {
                        console.log('[SW] Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(() => {
            console.log('[SW] Activation complete');
            return self.clients.claim();
        })
    );
});

// Fetch event - Serve cached content with network fallback
self.addEventListener('fetch', event => {
    const { request } = event;
    const url = new URL(request.url);

    // Skip non-GET requests
    if (request.method !== 'GET') {
        return;
    }

    // Skip external domains (except fonts and CDNs we cache)
    if (url.origin !== location.origin && 
        !url.hostname.includes('googleapis.com') && 
        !url.hostname.includes('cdnjs.cloudflare.com') &&
        !url.hostname.includes('formspree.io')) {
        return;
    }

    event.respondWith(
        cacheFirst(request)
    );
});

// Cache First Strategy - Good for static assets
async function cacheFirst(request) {
    try {
        // Try to get from cache first
        const cachedResponse = await caches.match(request);
        if (cachedResponse) {
            console.log('[SW] Serving from cache:', request.url);
            return cachedResponse;
        }

        // If not in cache, fetch from network
        console.log('[SW] Fetching from network:', request.url);
        const networkResponse = await fetch(request);
        
        // Cache successful responses
        if (networkResponse.status === 200) {
            const cacheName = isStaticFile(request.url) ? STATIC_CACHE : DYNAMIC_CACHE;
            const cache = await caches.open(cacheName);
            
            // Clone the response as it can only be consumed once
            cache.put(request, networkResponse.clone());
            
            // Limit dynamic cache size
            if (cacheName === DYNAMIC_CACHE) {
                limitCacheSize(DYNAMIC_CACHE, 50);
            }
        }
        
        return networkResponse;
        
    } catch (error) {
        console.log('[SW] Fetch failed:', error);
        
        // Return offline fallback for HTML pages
        if (request.headers.get('accept').includes('text/html')) {
            return caches.match('/index.html');
        }
        
        // For other resources, return a basic response
        return new Response('Offline', {
            status: 503,
            statusText: 'Service Unavailable',
            headers: new Headers({
                'Content-Type': 'text/plain'
            })
        });
    }
}

// Network First Strategy - Good for dynamic content
async function networkFirst(request) {
    try {
        // Try network first
        const networkResponse = await fetch(request);
        
        if (networkResponse.status === 200) {
            const cache = await caches.open(DYNAMIC_CACHE);
            cache.put(request, networkResponse.clone());
            limitCacheSize(DYNAMIC_CACHE, 50);
        }
        
        return networkResponse;
        
    } catch (error) {
        // Fallback to cache
        const cachedResponse = await caches.match(request);
        if (cachedResponse) {
            return cachedResponse;
        }
        
        throw error;
    }
}

// Helper function to check if file is static
function isStaticFile(url) {
    const staticExtensions = ['.css', '.js', '.png', '.jpg', '.jpeg', '.gif', '.svg', '.woff', '.woff2'];
    return staticExtensions.some(ext => url.includes(ext));
}

// Helper function to limit cache size
async function limitCacheSize(cacheName, maxItems) {
    const cache = await caches.open(cacheName);
    const keys = await cache.keys();
    
    if (keys.length > maxItems) {
        // Remove oldest entries
        const itemsToDelete = keys.slice(0, keys.length - maxItems);
        await Promise.all(
            itemsToDelete.map(key => cache.delete(key))
        );
        console.log(`[SW] Cache ${cacheName} trimmed to ${maxItems} items`);
    }
}

// Handle background sync for form submissions
self.addEventListener('sync', event => {
    if (event.tag === 'contact-form-sync') {
        event.waitUntil(syncContactForm());
    }
});

// Sync form data when back online
async function syncContactForm() {
    try {
        // Get stored form data from IndexedDB or localStorage
        const formData = getStoredFormData();
        
        if (formData && formData.length > 0) {
            for (const data of formData) {
                await submitFormData(data);
            }
            
            // Clear stored data after successful sync
            clearStoredFormData();
            console.log('[SW] Form data synced successfully');
        }
    } catch (error) {
        console.log('[SW] Form sync failed:', error);
    }
}

// Helper functions for form data management
function getStoredFormData() {
    // Implementation would depend on your storage strategy
    return JSON.parse(localStorage.getItem('pendingFormData') || '[]');
}

function clearStoredFormData() {
    localStorage.removeItem('pendingFormData');
}

async function submitFormData(data) {
    const response = await fetch('https://formspree.io/f/xrbykgjd', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });
    
    if (!response.ok) {
        throw new Error('Form submission failed');
    }
    
    return response;
}

// Handle push notifications (if implemented later)
self.addEventListener('push', event => {
    if (event.data) {
        const data = event.data.json();
        const options = {
            body: data.body,
            icon: '/Logo Ms Constructions.png',
            badge: '/Logo Ms Constructions.png',
            data: data.url
        };
        
        event.waitUntil(
            self.registration.showNotification(data.title, options)
        );
    }
});

// Handle notification clicks
self.addEventListener('notificationclick', event => {
    event.notification.close();
    
    if (event.notification.data) {
        event.waitUntil(
            clients.openWindow(event.notification.data)
        );
    }
});

console.log('[SW] Service Worker loaded successfully');