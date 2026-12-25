// [secondo, testo, tono]: q calmo, n normale, u urlato, g gigante
const FRASI = [[1.98, "Come osate?", "q"],
  [3.77, "COME OSATE", "u"],
  [4.47, "non esservi ancora iscritti alla Scuola di Magia e Stregoneria di HOGWARTS?!", "u"],
  [8.98, "Ebbene…", "q"],
  [10.22, "Preparate i vostri mantelli, lucidate le bacchette", "n"],
  [13.03, "e fate le valigie!", "n"],
  [14.18, "Perché siete ufficialmente invitati a…", "n"],
  [17.05, "HOGWARTS!", "g"],
  [18.39, "Vi aspetta un viaggio nel magico mondo di Harry Potter,", "n"],
  [21.62, "con tanto di ingresso ai Warner Bros. Studio Tour – The Making of Harry Potter!", "n"],
  [26.61, "Potrete passeggiare tra i set originali, scoprire i segreti delle riprese,", "n"],
  [31.17, "visitare la Sala Grande, Diagon Alley e molto altro!", "n"],
  [34.46, "E ATTENZIONE, perché non avete SCUSE!", "u"],
  [37.11, "Avete UN ANNO INTERO per scegliere quando prenotare la vostra visita!", "n"],
  [41.4, "Dunque, mi spiegate COSA STATE ASPETTANDO?!", "u"],
  [44.22, "VOGLIO VEDERE LE VALIGIE PRONTE!", "u"],
  [45.99, "VOGLIO VEDERE I BIGLIETTI PRENOTATI!", "u"],
  [48.23, "E NON PROVATE A DELUDERMI!", "u"],
  [50.46, "Distinti saluti.", "q"],
  [51.59, "La vostra affezionatissima…", "q"],
  [53.82, "Minerva McGonagall", "q"]];
// volume della voce 25 volte al secondo: una cifra in base 36 per volta, 0 silenzio, z urlo
const VOLUME = '1100110111110211111111201011211212222110210000000287756b76feba7bhga6966441633222210000000000003czzzo5iwwvf9vsl739gadhepua46ola5hzba1szffjh752mll702lo8fs7781pzzkxfbranm45begtsb623rsf4sjdiflizu79jzzzxm27ktb525866200000000000001ci24ida9aahd8410000000000000000cff2qqpyz77qlikzm72mmqfqnf2kvkc757b61008chg4987qzo2kmlm2e8107jh204ud308lj610czz66zskn8zk795413842012220gle24ka877nlc2hi8315qd7csgaenjmd2qeda4aa3ezzzm08liuyxzztj10000000006hzzzvq26ivd635867200000000000000352122214cpd6742uc30agf8656hvt848iegmkjjmtzz7apb2oderuf9itcboe7dzydhlxl1xzzf205n9ae253213knej1egb41pi4iedbfun9877jvid65bpvf8gmd22fzzp4ed75651nqg6cm52afdpi91154upb6dfid92itfalqd464tww8esj1wzp400af752200000002zr2qmr8jm2dga79ib76srhff58giia99rb16tlnt89nfjrtl9347613325b68xe3gnmghkc8b9ki6its5el6wlbilbe47jqkc65884222226hocqt1ifeba6chb9kvgwagpzzrd451875369szk6vn8jwwxefcnd613wnofmjowk810vpzzyoc440ada52000002hcdzwo00cxjd7788olnc5566316vu61gzlbdzvqzskzq2opd8a27yh8534311000122fzpasp1uvqlifzr75alghc16tqke6cc19977788689ohqd04zzecet4crlbid9zkjplhwfzp742jf74532373278300112141000000001gzqb421885211138f89205zs5wzzd1gd2gm7po73izd6vj712mn10mzyn772cdb80000002zzf76shcrcjuogldohjzbsn68xj2fszzc523944134324zzm84rn8qejuojpi93wj977wn40sz5avpkfvlmvws5196513331002qyj434zzz204oqzqtzzh8zth2sypzxh6dka87863100000000000000047hzlha3gurf2edda7a6864313431000000000bmtzerydb72feg732gf29ccldd215648997869720000000oxvwsoqkd84arimnf178mf848713543210000000000000111333346556656646486774687787899aaabababcba988999aa87879776767889a77767878987767777787676555566535554544443333333222222111110000';
const BRUCIA = 55.63, DURATA = 60.83;
