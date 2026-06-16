import https from "https";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, "..", "public", "images");

/** 62 fashion-related Pexels photos (verified CDN URLs) */
const FASHION_URLS = [
    "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg",
    "https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg",
    "https://images.pexels.com/photos/1462637/pexels-photo-1462637.jpeg",
    "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg",
    "https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg",
    "https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg",
    "https://images.pexels.com/photos/2681751/pexels-photo-2681751.jpeg",
    "https://images.pexels.com/photos/2680393/pexels-photo-2680393.jpeg",
    "https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg",
    "https://images.pexels.com/photos/768015/pexels-photo-768015.jpeg",
    "https://images.pexels.com/photos/977796/pexels-photo-977796.jpeg",
    "https://images.pexels.com/photos/3404200/pexels-photo-3404200.jpeg",
    "https://images.pexels.com/photos/5680043/pexels-photo-5680043.jpeg",
    "https://images.pexels.com/photos/3404201/pexels-photo-3404201.jpeg",
    "https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg",
    "https://images.pexels.com/photos/3404203/pexels-photo-3404203.jpeg",
    "https://images.pexels.com/photos/3654778/pexels-photo-3654778.jpeg",
    "https://images.pexels.com/photos/3348748/pexels-photo-3348748.jpeg",
    "https://images.pexels.com/photos/1485031/pexels-photo-1485031.jpeg",
    "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg",
    "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg",
    "https://images.pexels.com/photos/2835066/pexels-photo-2835066.jpeg",
    "https://images.pexels.com/photos/2894941/pexels-photo-2894941.jpeg",
    "https://images.pexels.com/photos/291762/pexels-photo-291762.jpeg",
    "https://images.pexels.com/photos/371167/pexels-photo-371167.jpeg",
    "https://images.pexels.com/photos/4131061/pexels-photo-4131061.jpeg",
    "https://images.pexels.com/photos/4380971/pexels-photo-4380971.jpeg",
    "https://images.pexels.com/photos/3404204/pexels-photo-3404204.jpeg",
    "https://images.pexels.com/photos/4935058/pexels-photo-4935058.jpeg",
    "https://images.pexels.com/photos/5708913/pexels-photo-5708913.jpeg",
    "https://images.pexels.com/photos/6311477/pexels-photo-6311477.jpeg",
    "https://images.pexels.com/photos/6311587/pexels-photo-6311587.jpeg",
    "https://images.pexels.com/photos/7671166/pexels-photo-7671166.jpeg",
    "https://images.pexels.com/photos/7697679/pexels-photo-7697679.jpeg",
    "https://images.pexels.com/photos/7948055/pexels-photo-7948055.jpeg",
    "https://images.pexels.com/photos/8888388/pexels-photo-8888388.jpeg",
    "https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg",
    "https://images.pexels.com/photos/994523/pexels-photo-994523.jpeg",
    "https://images.pexels.com/photos/1126993/pexels-photo-1126993.jpeg",
    "https://images.pexels.com/photos/1232459/pexels-photo-1232459.jpeg",
    "https://images.pexels.com/photos/6311394/pexels-photo-6311394.jpeg",
    "https://images.pexels.com/photos/1346188/pexels-photo-1346188.jpeg",
    "https://images.pexels.com/photos/1375848/pexels-photo-1375848.jpeg",
    "https://images.pexels.com/photos/1556902/pexels-photo-1556902.jpeg",
    "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg",
    "https://images.pexels.com/photos/1680170/pexels-photo-1680170.jpeg",
    "https://images.pexels.com/photos/10897596/pexels-photo-10897596.jpeg",
    "https://images.pexels.com/photos/1851198/pexels-photo-1851198.jpeg",
    "https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg",
    "https://images.pexels.com/photos/1975342/pexels-photo-1975342.jpeg",
    "https://images.pexels.com/photos/2043592/pexels-photo-2043592.jpeg",
    "https://images.pexels.com/photos/2233348/pexels-photo-2233348.jpeg",
    "https://images.pexels.com/photos/2440479/pexels-photo-2440479.jpeg",
    "https://images.pexels.com/photos/10897597/pexels-photo-10897597.jpeg",
    "https://images.pexels.com/photos/2699036/pexels-photo-2699036.jpeg",
    "https://images.pexels.com/photos/2835062/pexels-photo-2835062.jpeg",
    "https://images.pexels.com/photos/2981578/pexels-photo-2981578.jpeg",
    "https://images.pexels.com/photos/3009579/pexels-photo-3009579.jpeg",
    "https://images.pexels.com/photos/3054974/pexels-photo-3054974.jpeg",
    "https://images.pexels.com/photos/5893790/pexels-photo-5893790.jpeg",
    "https://images.pexels.com/photos/3258760/pexels-photo-3258760.jpeg",
    "https://images.pexels.com/photos/3363720/pexels-photo-3363720.jpeg",
];

function download(url, dest) {
    const fullUrl = `${url}?auto=compress&cs=tinysrgb&w=1400`;
    return new Promise((resolve, reject) => {
        const request = (targetUrl) => {
            https
                .get(targetUrl, { headers: { "User-Agent": "Mozilla/5.0 (compatible; MaisonRouge/1.0)" } }, (res) => {
                    if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                        return request(res.headers.location);
                    }
                    if (res.statusCode !== 200) {
                        return reject(new Error(`HTTP ${res.statusCode}`));
                    }
                    const file = fs.createWriteStream(dest);
                    res.pipe(file);
                    file.on("finish", () => file.close(() => resolve()));
                    file.on("error", reject);
                })
                .on("error", reject);
        };
        request(fullUrl);
    });
}

fs.mkdirSync(OUT_DIR, { recursive: true });

let ok = 0;
let fail = 0;

for (let i = 0; i < FASHION_URLS.length; i++) {
    const num = String(i + 1).padStart(2, "0");
    const dest = path.join(OUT_DIR, `fashion-${num}.jpg`);

    try {
        await download(FASHION_URLS[i], dest);
        const size = fs.statSync(dest).size;
        if (size < 5000) {
            fs.unlinkSync(dest);
            throw new Error("file too small");
        }
        console.log(`OK  fashion-${num}.jpg (${Math.round(size / 1024)}kb)`);
        ok++;
    } catch (err) {
        console.error(`FAIL fashion-${num}.jpg — ${err.message}`);
        fail++;
    }
}

console.log(`\nDone: ${ok} downloaded, ${fail} failed`);
