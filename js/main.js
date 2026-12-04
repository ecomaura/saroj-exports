/* v1.5.0 */
// WhatsApp number: country code + number, digits only (no + or spaces). REPLACE THIS.
var WHATSAPP_NUMBER = "919999999999";
function waLink(t){return "https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(t);}
document.querySelectorAll("[data-wa]").forEach(function(a){
  a.href=waLink(a.getAttribute("data-wa"));a.target="_blank";a.rel="noopener";});
var b=document.querySelector(".burger"),n=document.getElementById("nav");
b.addEventListener("click",function(){var o=n.classList.toggle("open");b.setAttribute("aria-expanded",o);});
document.getElementById("yr").textContent=new Date().getFullYear();
var f=document.getElementById("cf");
if(f)f.addEventListener("submit",function(e){e.preventDefault();var d=new FormData(f);
  var m="New enquiry - Saroj Exports\nName: "+d.get("name")+"\nCompany: "+d.get("company")+"\nCountry: "+d.get("country")+"\nEmail: "+d.get("email")+"\nInterested in: "+d.get("interest")+"\nMessage: "+d.get("message");
  window.open(waLink(m),"_blank","noopener");});

document.querySelectorAll("[data-tel]").forEach(function(a){a.href="tel:+"+WHATSAPP_NUMBER;});
