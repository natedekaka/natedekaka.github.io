# Subnetting Worksheet

From the article "Advanced Computer Networks: IP Addresses, Simple Subnetting, and Troubleshooting".

Work without a subnet calculator. For each address, write:

- Network address
- Broadcast address
- Usable host range
- Number of hosts

## A. Exercises

1. `192.168.1.10/24`
2. `192.168.10.70/26`
3. `10.0.0.5/25`
4. `172.16.5.130/26`
5. `192.168.20.200/27`
6. `10.10.10.10/28`
7. Which is usable in `192.168.10.64/26`?
   - a. `192.168.10.60`
   - b. `192.168.10.64`
   - c. `192.168.10.100`
   - d. `192.168.10.127`
   - e. `192.168.10.130`
8. Laptop A: `192.168.10.10/24`. Laptop B: `192.168.10.70/26`.
   Are they in the same subnet? Explain from each device's point of view.

## B. Answer key

1. `/24`: network `192.168.1.0`, broadcast `192.168.1.255`, hosts `192.168.1.1–254`, 254 hosts.
2. `/26`: block 64 → subnet `.64`; network `192.168.10.64`, broadcast `192.168.10.127`, hosts `.65–126`, 62 hosts.
3. `/25`: block 128 → subnet `.0`; network `10.0.0.0`, broadcast `10.0.0.127`, hosts `10.0.0.1–126`, 126 hosts.
4. `/26`: block 64 → subnet `.128`; network `172.16.5.128`, broadcast `172.16.5.191`, hosts `.129–190`, 62 hosts.
5. `/27`: block 32 → subnet `.192`; network `192.168.20.192`, broadcast `192.168.20.223`, hosts `.193–222`, 30 hosts.
6. `/28`: block 16 → subnet `.0`; network `10.10.10.0`, broadcast `10.10.10.15`, hosts `10.10.10.1–14`, 14 hosts.
7. **c. `192.168.10.100`** (range `.65–126`).
8. **No.** A uses /24 and treats every `192.168.10.x` as one network. B uses /26 with network `192.168.10.64`, so it treats A (`192.168.10.10`) as outside its subnet and sends replies via the gateway. Different masks make their views asymmetric.

## C. Quick formulas

- Block size = 256 − the last mask octet.
- Number of addresses = 2^(32 − prefix).
- Usable hosts = number of addresses − 2.
