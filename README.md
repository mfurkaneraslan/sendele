# Sendele

Tek dokunuşla oynanan, sakar bir yürüyüş bulmacası. Necmi'nin bir ayağı yerde, öteki etrafında dönüyor: dokununca dönen ayak yere basar, sıra öbürüne geçer. Durağa en az adımla ulaş.

- Mobil: ekrana dokun. Klavye: Boşluk adım, R baştan.
- 100 bölüm (10 bölge, sırayla açılır, bölüm haritası yol şeklinde): geniş sokaklar, polis olan bölümde çime basmak yasak (polis her şeyi görür, bölüm baştan başlar), polis yoksa serbest, kaygan su birikintileri, güvercinler, devriye gezen köpekler ve kaleye sokulacak top.
- Defter karalaması çizim stili.
- Tek dosya HTML5 Canvas, bağımlılık yok. `index.html` dosyasını açman yeterli.

Tüm görseller kodla çizilmiş özgün çizimlerdir.

## iOS (TestFlight)

Oyun Capacitor ile iOS uygulamasına sarılı (`ios/`, paket kimliği `com.mfurkaneraslan.sendele`). Mac gerekmez: build, GitHub Actions'ın macOS makinesinde yapılır.

- Çalıştırma: GitHub > Actions > **iOS TestFlight** > Run workflow.
- Gereken repo secret'ları (Settings > Secrets and variables > Actions): `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_KEY_P8` (.p8 dosyasının tüm metni). `APPLE_TEAM_ID` isteğe bağlı (varsayılan T4XQPYW3H9). Anahtarın rolü **Admin** olmalı (bulut imzalama için).
- Secret'lar yoksa iş yine derler ama yüklemez.
- Oyunu değiştirince yalnızca kökteki `index.html` güncellenir; iOS kopyası build sırasında üretilir.
