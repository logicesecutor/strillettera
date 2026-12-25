// [secondo, testo, tono]: q calmo, n normale, u urlato, g gigante
const FRASI = [[1.98, "Come osate?", "q"],
  [3.77, "COME OSATE", "u"],
  [4.47, "non esservi ancora iscritti alla Scuola di Magia e Stregoneria di HOGWARTS?!", "u"],
  [8.98, "Ebbene…", "q"],
  [10.22, "Preparate i vostri mantelli, lucidate le bacchette", "n"],
  [13.03, "e fate le valigie!", "n"],
  [14.18, "Perché siete ufficialmente invitati a…", "n"],
  [17.05, "HOGWARTS!", "g"],
  [18.6, "Vi aspetta un viaggio nel magico mondo di Harry Potter,", "n"],
  [21.83, "con tanto di ingresso ai Warner Bros. Studio Tour – The Making of Harry Potter!", "n"],
  [26.81, "Potrete passeggiare tra i set originali, scoprire i segreti delle riprese,", "n"],
  [31.38, "visitare la Sala Grande, Diagon Alley e molto altro!", "n"],
  [34.66, "E ATTENZIONE, perché non avete SCUSE!", "u"],
  [37.32, "Avete UN ANNO INTERO per scegliere quando prenotare la vostra visita!", "n"],
  [41.6, "Dunque, mi spiegate COSA STATE ASPETTANDO?!", "u"],
  [44.42, "VOGLIO VEDERE LE VALIGIE PRONTE!", "u"],
  [46.2, "VOGLIO VEDERE I BIGLIETTI PRENOTATI!", "u"],
  [48.43, "E NON PROVATE A DELUDERMI!", "u"],
  [50.66, "Distinti saluti.", "q"],
  [51.8, "La vostra affezionatissima…", "q"],
  [54.01, "Minerva McGranitt", "q"]];
// volume della voce 25 volte al secondo: una cifra in base 36 per volta, 0 silenzio, z urlo
const VOLUME = '1100110111110111111111201011211212222110210000000277756b76fdb96ahg96866441632222110000000000003bzzxn5iuvue8url738gadhdot946nla5hyb91rzfeig742lll702ko7fr7781ozzkwfbqaml45begsrb622qrf4rjciekixt79izzzwl27ksb525766200000000000001ch24ida99agc8410000000000000000cff2ppoxz77plijzm62mmpepmf2ktkb747a61008bhf4987pzn2klkl2e8107jh204td308li610bzz66zrjm8zj794313842012210gke24ja867mkc2hi8315qd7brgaemild2pdda4a93ezzzl08kitxwxzsi10000000008zzzzzzzzq12zzzyzzzs415761000000000000342122213bmg6741rd408hg9656etua46gfemjiinqyza9nd2gfasyeafse8nf6azzffjwn1szzl203m97f354211goej3chb41mj4gfdcfqoa876ivka559nxd4ekf22bzzr49b85651jqi5cl719fank81054nsc56gkeb2dtfbhue263ptx7epm1tzw6006h753200000001xu3mnqbfn4ah977hb75mqidf75eiib89qd23rlktb8kfjntjb437613324a74uh1glmhekc8b9dk4hqt8bl8snchkbe54hpkc75695222216irclx1gfeaa59ia9evbwddnzzqf462865358pzn6roagpvya7ane712unofkkltqa10pwzzyqe4407db62000001gcazzx106vmi8687mkjc5466312uq718zlcazxizudvn4nmf8935vj7534411000022czn5mo2mypliezr958kfhd12rnkf7bd17a67787689mjof02zzgccra9pmahe3znlolevizs741ie835333641674000121320000000019zqd431674211127f89303wv6rzzi1df1dl8hp73dyl2rn721jo20ixvp863bcb91000001zzh85tj9pdgsoelflkexfnm97wl2brzze421953134332wzn94qo6ohgrpgqib2tl974uo60iz88srlatngwyt6197523322001mzl533vzz302lrzrmzzj3yyi2nsqzwh7bjb86863200000000000000027bzhgb3duth2afca7a77643125310000000009lqximzfa82dch822dh28b9mcc415648897869720000001kuvspllhba49lgmme17fnjfitqi22200000000001112332455556466445766756768768989baaaa9bbb9978897aa87888767767778a876677789777678677876665555665445545444343333232222221111100000';
const BRUCIA = 55.60, DURATA = 60.80;
