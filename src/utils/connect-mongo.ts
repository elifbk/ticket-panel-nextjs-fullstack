import mongoose from "mongoose"


// env'deki veritabanı url'i
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017"


// mevcut bağlantıyı tutacağımız nesne
const cached: { connection?: typeof mongoose; promise?: Promise<typeof mongoose> } = {};


// veritabanına bağlanıcak ve bağlantıyı cache'e atıcaz
// fonksiyon tekrar çağrıldığında zaten cache'de bir bağlantı varsa yeni bir bağlantı oluşturmak yerine cache'deki bağlantıyı kullanıcak
async function connectMongo() {
    // eğer mevcut bir bağlantı varsa
    if (cached.connection) {
        // mevcut veritabanı bağlantısını döndür ve yeni bağlantı kurma
        return cached.connection
    }

    // henüz bir bağlantı kurulmamışsa:
    if (!cached.promise) {
        // yeni bir veritabanı bağlantısı oluştur
        // bufferCommands:false >> veritabanına bağlanmadan önce yapılan sorguların, bekletmek yerine hata vermesini sağlar
        cached.promise = mongoose.connect(MONGO_URI, { bufferCommands: false })
    }

    // mevcut bağlantı promise'ini kullanarak veritabanına bağlan
    try {
        cached.connection = await cached.promise
    } catch (error) {
        cached.promise = undefined
        throw error
    }

    // mevcut bağlantıyı return et
    return cached.connection


}

export default connectMongo