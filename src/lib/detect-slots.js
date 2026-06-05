/**
 * Mendeteksi area transparan (lubang foto) dari sebuah gambar secara otomatis
 * @param {string} imageSrc - Path atau DataURL dari gambar frame (.png / .webp)
 * @returns {Promise<Array>} Array berisi koordinat persentase {top, left, width, height}
 */
export async function detectTransparentSlots(imageSrc) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.src = imageSrc;

        img.onload = () => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');

            // Set ukuran canvas sesuai resolusi asli gambar
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);

            // Ambil data semua pixel (RGBA)
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageData.data;
            const width = canvas.width;
            const height = canvas.height;

            const visited = new Uint8Array(width * height);
            const boundingBoxes = [];

            // Helper untuk algoritma Breadth-First Search (BFS) pengelompokan pixel bolong
            function findBox(startX, startY) {
                let minX = startX, maxX = startX;
                let minY = startY, maxY = startY;
                const queue = [[startX, startY]];

                visited[startY * width + startX] = 1;

                while (queue.length > 0) {
                    const [x, y] = queue.shift();

                    if (x < minX) minX = x;
                    if (x > maxX) maxX = x;
                    if (y < minY) minY = y;
                    if (y > maxY) maxY = y;

                    // Cek 4 tetangga pixel (atas, bawah, kiri, kanan)
                    const neighbors = [
                        [x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]
                    ];

                    for (const [nx, ny] of neighbors) {
                        if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
                            const idx = ny * width + nx;
                            // Cek jika pixel transparan (Alpha = 0) dan belum dikunjungi
                            if (data[idx * 4 + 3] === 0 && !visited[idx]) {
                                visited[idx] = 1;
                                queue.push([nx, ny]);
                            }
                        }
                    }
                }

                // Ambil kotak jika ukurannya signifikan (abaikan noise pixel transparan kecil)
                const boxW = maxX - minX + 1;
                const boxH = maxY - minY + 1;
                if (boxW > width * 0.1 && boxH > height * 0.1) {
                    boundingBoxes.push({ minX, minY, maxX, maxY, boxW, boxH });
                }
            }

            // Pindai grid pixel gambar (loncat per 5 pixel untuk optimalisasi performa speed)
            for (let y = 0; y < height; y += 5) {
                for (let x = 0; x < width; x += 5) {
                    const idx = y * width + x;
                    // Jika mendeteksi pixel transparan (Alpha === 0)
                    if (data[idx * 4 + 3] === 0 && !visited[idx]) {
                        findBox(x, y);
                    }
                }
            }

            // Urutkan kotak hasil deteksi dari atas ke bawah (berdasarkan koordinat Y)
            boundingBoxes.sort((a, b) => a.minY - b.minY);

            // Konversi hasil pixel absolut menjadi koordinat string persentase (%)
            const finalSlots = boundingBoxes.map(box => ({
                left: `${((box.minX / width) * 100).toFixed(2)}%`,
                top: `${((box.minY / height) * 100).toFixed(2)}%`,
                width: `${((box.boxW / width) * 100).toFixed(2)}%`,
                height: `${((box.boxH / height) * 100).toFixed(2)}%`
            }));

            resolve(finalSlots);
        };

        img.onerror = (err) => reject(err);
    });
}