/**
 * Storage Service Interface
 * Open/Closed Principle: Open for extension, closed for modification
 */
class IStorage {
    save(key, value) {
        throw new Error('Method not implemented');
    }

    load(key) {
        throw new Error('Method not implemented');
    }

    remove(key) {
        throw new Error('Method not implemented');
    }

    clear() {
        throw new Error('Method not implemented');
    }
}

/**
 * LocalStorage Implementation
 * Liskov Substitution Principle: Can substitute IStorage
 */
class LocalStorageService extends IStorage {
    save(key, value) {
        try {
            const serialized = JSON.stringify(value);
            localStorage.setItem(key, serialized);
            return true;
        } catch (error) {
            console.error('Error saving to localStorage:', error);
            return false;
        }
    }

    load(key) {
        try {
            const serialized = localStorage.getItem(key);
            return serialized ? JSON.parse(serialized) : null;
        } catch (error) {
            console.error('Error loading from localStorage:', error);
            return null;
        }
    }

    remove(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error('Error removing from localStorage:', error);
            return false;
        }
    }

    clear() {
        try {
            localStorage.clear();
            return true;
        } catch (error) {
            console.error('Error clearing localStorage:', error);
            return false;
        }
    }
}

/**
 * Storage Factory
 * Factory Pattern: Create storage instances
 */
class StorageFactory {
    static create(type = 'localStorage') {
        switch (type) {
            case 'localStorage':
                return new LocalStorageService();
            case 'sessionStorage':
                return new SessionStorageService();
            default:
                return new LocalStorageService();
        }
    }
}

/**
 * SessionStorage Implementation (Optional)
 */
class SessionStorageService extends IStorage {
    save(key, value) {
        try {
            const serialized = JSON.stringify(value);
            sessionStorage.setItem(key, serialized);
            return true;
        } catch (error) {
            console.error('Error saving to sessionStorage:', error);
            return false;
        }
    }

    load(key) {
        try {
            const serialized = sessionStorage.getItem(key);
            return serialized ? JSON.parse(serialized) : null;
        } catch (error) {
            console.error('Error loading from sessionStorage:', error);
            return null;
        }
    }

    remove(key) {
        try {
            sessionStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error('Error removing from sessionStorage:', error);
            return false;
        }
    }

    clear() {
        try {
            sessionStorage.clear();
            return true;
        } catch (error) {
            console.error('Error clearing sessionStorage:', error);
            return false;
        }
    }
}
