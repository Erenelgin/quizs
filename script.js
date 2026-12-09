const quizs = [
    {soru:1, metin:"Bulut bilişimde son kullanıcıya doğrudan tarayıcı veya istemci üzerinden sunulan hazır yazılımları (örneğin e-posta veya ofis uygulamaları) ifade eden model hangisidir?", cevaplar:["SaaS", "PaaS", "IaaS", "On-Premises"]},
    {soru:2, metin:"JavaScript'te bir değişkenin değerinin değiştirilemeyeceğini belirtmek için hangi anahtar kelime kullanılır?", cevaplar:["let", "var", "const", "static"]},//c
    {soru:3, metin:"JavaScript'te bir dizinin sonuna yeni eleman eklemek için hangi metot kullanılır?", cevaplar:["pop()", "push()", "shift()", "unshift()"]},//b
    {soru:4, metin:"HTTP durum kodlarından hangisi Bulunamadı (Not Found) anlamına gelir?", cevaplar:["404", "202", "301", "500"]},//a
    {soru:5, metin:"Altyapı, çalışma zamanı ve işletim sisteminin bulut sağlayıcısı tarafından yönetildiği; kullanıcının yalnızca kendi uygulamasını ve verisini dağıttığı bulut modeli hangisidir?", cevaplar:["IaaS", "FaaS", "SaaS", "PaaS"]},//d
    {soru:6, metin:"Özel ağdaki (private IP) cihazların internete çıkarken tek veya sınırlı sayıda genel IP (public IP) adresini paylaşmasını sağlayan mekanizma hangisidir?", cevaplar:["DHCP", "SNMP", "NAT", "STP"]},//c
]


let h = document.getElementById("bas");
let container = document.createElement("div");
container.classList.add("anakapsayici");
h.appendChild(container);

let index = 0;
let puan = 0;
function sorular(quizs){
        let sorucap = document.createElement("div");
        sorucap.classList.add("sorukapsayici");
        container.appendChild(sorucap);
        let soru = document.createElement("h3");
        soru.classList.add("yazilar");
        soru.textContent = quizs[index].soru;
        sorucap.appendChild(soru);
        let metincap = document.createElement("div");
        container.appendChild(metincap)
        let metin= document.createElement("h4");
        metin.textContent = quizs[index].metin;
        metin.classList.add("yazilar");
        metincap.appendChild(metin);
        let cevapcap = document.createElement("div")
        cevapcap.classList.add("cevapkapsayici");
        container.appendChild(cevapcap);
        for(let i=0; i<quizs[index].cevaplar.length; i++){
            let but = document.createElement("button");
            but.classList.add("buton")
            but.textContent = quizs[index].cevaplar[i];
            cevapcap.appendChild(but);

             but.addEventListener("click", function(){
                
                
                if(quizs[index].soru === 1 && i == 0){
                    puan += 5;
                    paragraf.textContent = "anlık puan = " + puan;
                    paragraf1.textContent = "bilinen soru sayısı = " + puan/5;
                }
                else if(quizs[index].soru == 2 && i == 2){
                    puan += 5;
                    paragraf.textContent = "anlık puan = " + puan;
                    paragraf1.textContent = "bilinen soru sayısı = " + puan/5;
                }
                else if(quizs[index].soru == 3 && i == 1){
                    puan += 5;
                    paragraf.textContent = "anlık puan = " + puan;
                    paragraf1.textContent = "bilinen soru sayısı = " + puan/5;
                }
                else if(quizs[index].soru == 4 && i == 0){
                    puan += 5;
                    paragraf.textContent = "anlık puan = " + puan;
                    paragraf1.textContent = "bilinen soru sayısı = " + puan/5;
                }
                else if(quizs[index].soru == 5 && i == 3){
                    puan += 5;
                    paragraf.textContent = "anlık puan = " + puan;
                    paragraf1.textContent = "bilinen soru sayısı = " + puan/5;
                }
                else if(quizs[index].soru == 6 && i == 2){
                    puan += 5;
                    paragraf.textContent = "anlık puan = " + puan;
                    paragraf1.textContent = "bilinen soru sayısı = " + puan/5;
                }
                index++
                container.style.animation = "none";
                container.innerHTML = "";
                container.style.animation = "loading 5s ease";
                if(index < 6){
                    sorular(quizs);
                }
                else{
                    let bitis = document.createElement("div");
                    container.appendChild(bitis);
                    let bitisyazi = document.createElement("h4");
                    bitisyazi.classList.add("yazilar");
                    let toplamsoru = document.createElement("h4");
                    toplamsoru.classList.add("yazilar")
                    bitisyazi.textContent = "toplam puan = " + puan + " (her soru 5 puan)"
                    toplamsoru.textContent = "bilinen soru sayısı = " + puan/5;
                    bitis.appendChild(bitisyazi);
                    bitis.appendChild(toplamsoru);
                }
                
            })
        }
    }
let menu = document.getElementById("menu")
let icerik = document.getElementById("icerik")
let kapa = document.getElementById("kapama")
let paragraf = document.createElement("p");
let paragraf1 = document.createElement("p");
paragraf.classList.add("yazilar");
paragraf.textContent = "anlık puan = " + puan;
icerik.appendChild(paragraf);
paragraf1.classList.add("yazilar");
paragraf1.textContent = "bilinen soru sayısı = " + puan/5;
icerik.appendChild(paragraf1);
menu.addEventListener("click", function(){
    icerik.style.display="block";
})
sorular(quizs)

kapa.addEventListener("click", function(){
    icerik.style.display="none";
})





  



   
   
    
    
