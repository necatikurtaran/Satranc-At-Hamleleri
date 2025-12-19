function calculate(){

    clearBoard(); // Tahtadaki knight ve move işaretlerini temizleyip sıfırdan hesap yapar.

    // Input kutusundaki koordinatı alır ve harfleri büyüterek (d3 den D3) standart forma çevirir.
    const input=document.getElementById("coordInput").value.toUpperCase();
     
    // Sonuçların yazılacağı <p id="result"> HTML elemanını JS tarafında yakalar.
    const result=document.getElementById("result");
     
    // Girilen koordinatın A-H harfi ve 1-8 rakamı formatına uyup uymadığını kontrol eder.
    // ^(baştan başla),  $(burda bitsin)
    if(!/^[A-H][1-8]$/.test(input)){
     
    // Koordinat hatalıysa kullanıcıya uyarı mesajı ekranda gösterilir.
    result.textContent="Geçerli koordinat gir (A1-H8)" 
    return; // Hatalı girişte fonksiyonu durdurur.Aşağıdaki hesapların çalışmasını engeller.
     }
    
     
    // Koordinattaki harfi (A-H) 0-7 arası sayıya çevirir.
    //A harfinin kodu 65 olduğu için 65 çıkarıyoruz. file artık kaçıncı sütun demek.
     const file=input.charCodeAt(0)- 65; // A=0
    
    //Koordinattaki rakamı (1-8) sayıya çevirir. Burda rank satır numarasadır.
    const rank=parseInt(input[1]); // 1-8
    
    //Atın bulunduğu kareyi “knight” sınıfıyla işaretleyip yeşil çerçeveyle gösterir.
    highlight(input,"knight");
    
    // Atın gidebileceği tüm olası yönleri bir dizi olarak tanımladık.
    const moves= [
        // 1sağ 2 yukarı, 2 sağ 1 yukarı, 1sol 2 yukarı, 2 sol 1 yukarı.
        [1,2], [2,1],[-1,2],[-2,1],
        [1,-2], [2,-1],[-1,-2], [-2,-1]
      ];

      // Tahta dışına taşmayan geçerli hamleleri toplayacağımız boş listeyi oluşturur.
      let validMoves=[];
    
    //Atın 8 olası hamle yönünü sırayla dolaşır ve her seferinde dx, dy değerlerini alır.
    for(let[dx,dy] of moves){

    //Yeni sütunu, mevcut sütuna dx ekleyerek hesaplar (sağa,sola kaydırır)    
    // D3 teyken dx=2 ise newFile=5 ( F sütunu)
    const newFile= file+dx;
   
    //Yeni satırı, mevcut satıra dy ekleyerek hesaplar.(yukarı aşağı kaydırır).
    const newRank= rank+dy;
    
    //Hesaplanan yeni konumun tahta sınırları içinde olup olmadığını kontrol eder.
    if(newFile >=0 && newFile<8 && newRank >=1 && newRank <=8) {
    
    
    //Sayısal (newFile, newRank) değerini tekrar satranç koordinatına (örnek F5) çevirir.
    const coord= String.fromCharCode(65+newFile)+ newRank;

    // Bulunan geçerli hamle karesini move sınıfıyla boyayıp tahtada turuncu işaretler.
    highlight(coord,"move");
    
    // Geçerli hamlenin koordinatını listeye ekler
    validMoves.push(coord);
  }
  }
  // Toplanan hamleleri virgülle birleştirip kullanıcıya tek satırda gösterir.
  result.textContent= `Atın gidebileceği kareler: ${validMoves.join(", ")}`;
}


// Verilem koordinattaki kareyi bulup,ona bir CSS sınıfı eklemek için yardımcı fonksiyonu başlatttık.
function highlight (coord,className){

// HTML’de data-coord="D3" gibi etiketi olan kareyi seçer.
const square= document.querySelector(`[data-coord="${coord}"]`);

//Kare bulunduysa  ona “knight” veya “move” sınıfını ekler.
if(square) square.classList.add(className);
}

// Tahtadaki tüm işaretlemeleri ve sonucu temizleyen fonksiyonu başlatır.
function clearBoard() {
    //Tahtadaki tüm kareleri (.square) seçer ve tek tek dolaşır.
    document.querySelectorAll(".square").forEach(sq=> {

    sq.classList.remove("knight","move");


    });
    document.getElementById("result").textContent="" ;
}