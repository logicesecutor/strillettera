// [secondo, testo, tono]: q calmo, n normale, u urlato, g gigante
const FRASI = [[1.98, "Come osate?", "q"],
  [3.72, "COME OSATE", "u"],
  [4.4, "non esservi ancora iscritti alla Scuola di Magia e Stregoneria di HOGWARTS?!", "u"],
  [8.8, "Ebbene…", "q"],
  [10.01, "Preparate i vostri mantelli, lucidate le bacchette", "n"],
  [12.75, "e fate le valigie!", "n"],
  [13.87, "Perché siete ufficialmente invitati a…", "n"],
  [16.67, "HOGWARTS!", "g"],
  [18.18, "Vi aspetta un viaggio nel magico mondo di Harry Potter,", "n"],
  [21.33, "con tanto di ingresso ai Warner Bros. Studio Tour – The Making of Harry Potter!", "n"],
  [26.19, "Potrete passeggiare tra i set originali, scoprire i segreti delle riprese,", "n"],
  [30.64, "visitare la Sala Grande, Diagon Alley e molto altro!", "n"],
  [33.84, "E ATTENZIONE, perché non avete SCUSE!", "u"],
  [36.43, "Avete UN ANNO INTERO per scegliere quando prenotare la vostra visita!", "n"],
  [40.61, "Dunque, mi spiegate COSA STATE ASPETTANDO?!", "u"],
  [43.36, "VOGLIO VEDERE LE VALIGIE PRONTE!", "u"],
  [45.09, "VOGLIO VEDERE I BIGLIETTI PRENOTATI!", "u"],
  [47.27, "E NON PROVATE A DELUDERMI!", "u"],
  [49.44, "Distinti saluti.", "q"],
  [50.55, "La vostra affezionatissima…", "q"],
  [52.71, "Minerva McGranitt", "q"]];
// volume della voce 25 volte al secondo: una cifra in base 36 per volta, 0 silenzio, z urlo
const VOLUME = '110011011011011111111120101121111222211021000000138866dc69db998hjf8886541632233110000000000007jzzv9dstyj8orr936hbcicos858tf87puc63zwbfl980dooh01kob9r8891mzzjwddo9oi57gekyl852kmp7hqfijjitzb7hzzzvh26kq96169a610000000000000ak45eebaabec7410000000000000006cg8asjuyi0lom9zq73ikqfrmd0lulb848931038ch58fdcxt6erdo3c9108ml108uc00don210pzs0nzjofnrd95513852012320dnb19l997cqk59gg521fl2bolaeknlf0ohij5a92fzzzd0clgutswyrc0000000000tzzzzzzzr02xzzwzzzj417a60000000000002430223329mh6951oc20chg9a68oqm74fofjjggjlzzg8kh1igaxxdbgucale7gzzehny93zzw400lebd544321gngk3aib50mg4gdgbdum999evpnc76gzk6cnk63ayzu3df95751lod6ck12ddiqd4035btmbbeohj1fwkhfpf363tzs9fse2zzp300gb74200000000pt3hlobdk2bf97al95aslded1afgdbbli31mlipf7jghosmb636513326d4du45hkiclf9bbcl5fjrb8nannafh9c46gmjd86992222338zldz89gdbda8gbcftatdeozttf86186336kwycbsharwyifcmj820psmkkhmvsc10spzzwnb820e894100000ffetyv102ypk9789tnnc655521fug30vwmhrzdzw4ws4lyi9c45yic548521000122pyfjsd1yonjfrxe88ihij31tpoibaa088778be999nin10mzjgcog5jndfe1utmpnfxazk743ie3432246049710012223000000001bztha2186411114dga710jzglzzp1ai1cs9kt83ezh5vk614rg00uzwf977bba2000001yzqa5qn9ndjuoemkpemr9tj3iza3mtzl750765224441xzo84rnaremvrkom2czg95kui02zk2nzv6qp7zxr6187613330005xzj669zz810gqwv8zzr1uzl2nzvztj9ckb96774100000000000000067wpie59qpf2addcce7b64214421000000002gnwpdyhaa4cbe722ge2adigc911656aab6a9841000000eprnljkhbb4djeki936fmfejqpb03000000000001113323355454555454656545766767889a9899a9a98877788a877778566666778875656669686666667766665545555434444443433333222222221111100000';
const BRUCIA = 54.26, DURATA = 59.46;
