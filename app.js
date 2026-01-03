const amount = document.getElementById("amount");
const toast = document.getElementById("toast");

document.querySelectorAll(".quick button").forEach(btn=>{
  btn.onclick=()=> amount.value = btn.dataset.value;
});

document.getElementById("donateBtn").onclick=()=>{
  if(!amount.value){
    showToast("Masukkan jumlah donasi!");
    return;
  }
  showToast("Terima kasih telah support 969 Black Water Club 🔥");
};

function showToast(msg){
  toast.innerText=msg;
  toast.style.display="block";
  setTimeout(()=>toast.style.display="none",3000);
}
