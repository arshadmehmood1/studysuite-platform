export const initDB = () => {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open('StudySuiteDB', 1);

        request.onerror = (event) => {
            console.error('IndexedDB error:', event.target.error);
            reject('Error opening database');
        };

        request.onupgradeneeded = (event) => {
            const db = event.target.result;
            // Store for heavy files like PDFs and Videos
            if (!db.objectStoreNames.contains('files')) {
                db.createObjectStore('files', { keyPath: 'id' });
            }
            // Store for complex json objects if needed
            if (!db.objectStoreNames.contains('data')) {
                db.createObjectStore('data', { keyPath: 'key' });
            }
        };

        request.onsuccess = (event) => {
            resolve(event.target.result);
        };
    });
};

export const saveFile = async (id, file, metadata = {}) => {
    try {
        const db = await initDB();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction(['files'], 'readwrite');
            const store = transaction.objectStore('files');
            
            const record = {
                id,
                file,
                metadata,
                timestamp: new Date().toISOString()
            };
            
            const request = store.put(record);
            
            request.onsuccess = () => resolve(true);
            request.onerror = () => reject(request.error);
        });
    } catch (error) {
        console.error('Failed to save file:', error);
        return false;
    }
};

export const getFile = async (id) => {
    try {
        const db = await initDB();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction(['files'], 'readonly');
            const store = transaction.objectStore('files');
            const request = store.get(id);
            
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    } catch (error) {
        console.error('Failed to get file:', error);
        return null;
    }
};

export const getAllFiles = async () => {
    try {
        const db = await initDB();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction(['files'], 'readonly');
            const store = transaction.objectStore('files');
            const request = store.getAll();
            
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    } catch (error) {
        console.error('Failed to get files:', error);
        return [];
    }
};

export const deleteFile = async (id) => {
    try {
        const db = await initDB();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction(['files'], 'readwrite');
            const store = transaction.objectStore('files');
            const request = store.delete(id);
            
            request.onsuccess = () => resolve(true);
            request.onerror = () => reject(request.error);
        });
    } catch (error) {
        console.error('Failed to delete file:', error);
        return false;
    }
};
