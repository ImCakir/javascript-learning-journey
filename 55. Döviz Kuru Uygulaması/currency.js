class Currency {
    
    constructor() {
        // Base URL, seçilen para birimi buraya eklenecek
        this.url = "https://api.exchangerate-api.com/v4/latest/";
    }

    async exchange(amount, firstCurrency, secondCurrency) {
        console.log("fetch gidiyor...");

        try {
            // Seçilen para birimi ile isteği yap
            const response = await fetch(`${this.url}${firstCurrency}`);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            console.log("API sonucu:", result);

            // Kur değerini al
            const rate = result.rates[secondCurrency];
            if (!rate) throw new Error(`${secondCurrency} için veri yok!`);

            // Hesapla ve döndür
            const exchangedResult = amount * rate;
            return exchangedResult;

        } catch (error) {
            console.error("API isteğinde hata:", error);
            return 0; // hata olursa 0 döner
        }
    }
}