const MediCareStorage = {
    get(key) {
        try {
            return JSON.parse(localStorage.getItem(key)) || [];
        } catch (error) {
            console.error("Storage read error:", error);
            return [];
        }
    },

    save(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error("Storage save error:", error);
            return false;
        }
    },

    add(key, item) {
        const items = this.get(key);
        items.push(item);
        return this.save(key, items);
    }
};

window.MediCareStorage = MediCareStorage;