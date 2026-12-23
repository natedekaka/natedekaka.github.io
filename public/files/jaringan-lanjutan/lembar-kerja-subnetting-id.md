# Lembar Kerja Subnetting

Dari artikel "Jaringan Komputer Lanjutan: IP Address, Subnetting Sederhana, dan Troubleshooting".

Kerjakan tanpa kalkulator subnet. Untuk setiap alamat, tulis:

- Network address
- Broadcast address
- Rentang host yang bisa dipakai
- Jumlah host

## A. Latihan

1. `192.168.1.10/24`
2. `192.168.10.70/26`
3. `10.0.0.5/25`
4. `172.16.5.130/26`
5. `192.168.20.200/27`
6. `10.10.10.10/28`
7. Mana yang bisa dipakai di `192.168.10.64/26`?
   - a. `192.168.10.60`
   - b. `192.168.10.64`
   - c. `192.168.10.100`
   - d. `192.168.10.127`
   - e. `192.168.10.130`
8. Laptop A: `192.168.10.10/24`. Laptop B: `192.168.10.70/26`.
   Apakah keduanya berada di subnet yang sama? Jelaskan dari sudut pandang masing-masing.

## B. Kunci

1. `/24`: network `192.168.1.0`, broadcast `192.168.1.255`, host `192.168.1.1–254`, 254 host.
2. `/26`: blok 64 → subnet `.64`; network `192.168.10.64`, broadcast `192.168.10.127`, host `.65–126`, 62 host.
3. `/25`: blok 128 → subnet `.0`; network `10.0.0.0`, broadcast `10.0.0.127`, host `10.0.0.1–126`, 126 host.
4. `/26`: blok 64 → subnet `.128`; network `172.16.5.128`, broadcast `172.16.5.191`, host `.129–190`, 62 host.
5. `/27`: blok 32 → subnet `.192`; network `192.168.20.192`, broadcast `192.168.20.223`, host `.193–222`, 30 host.
6. `/28`: blok 16 → subnet `.0`; network `10.10.10.0`, broadcast `10.10.10.15`, host `10.10.10.1–14`, 14 host.
7. **c. `192.168.10.100`** (rentang `.65–126`).
8. **Tidak.** A memakai /24 dan menganggap semua `192.168.10.x` satu jaringan. B memakai /26 dengan network `192.168.10.64`, sehingga A (`192.168.10.10`) dianggap di luar subnet dan balasannya dikirim lewat gateway. Mask yang berbeda membuat pandangan keduanya tidak simetris.

## C. Rumus cepat

- Block size = 256 − oktet mask terakhir.
- Jumlah alamat = 2^(32 − prefix).
- Host usable = jumlah alamat − 2.
