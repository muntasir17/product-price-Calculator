let scrollRevealOption = {
    distance: "15px",
    duration: 400,
};
ScrollReveal().reveal(".conta", {
    ...scrollRevealOption,
    origin: "top",
});
ScrollReveal().reveal(".conta", {
     ...scrollRevealOption,
     delay: 400,
});

let buttns = document.querySelectorAll(".buy");
let priceCOntainer = document.querySelector(".priceCOntainer");
let totalPrice = 0;
let pricetext = document.querySelector(".TotalPrice")
buttns.forEach((key)=>{
key.addEventListener("click",()=>{
let div = document.createElement("div");
div.classList.add(
  "w-[380px]", "h-[110px]", "flex", "justify-between", "items-center",
  "bg-gray-800", "rounded-xl", "shadow-lg", "px-4", "transition", "duration-300",
  "hover:shadow-xl", "hover:bg-gray-700"
);
let imagetag = document.createElement("img");
imagetag.classList.add(
  "w-[70px]", "h-[70px]", "rounded-lg", "object-cover", "border", "border-gray-600",
  "shadow-md"
);
let priceTag = document.createElement("h1");
priceTag.classList.add(
  "text-yellow-300", "text-[18px]", "font-semibold", "tracking-wide"
);
let deletBnt = document.createElement("button");
deletBnt.classList.add(
  "px-4", "py-2", "text-white", "bg-red-500", "rounded-lg",
  "border", "border-red-500", "font-medium", "cursor-pointer",
  "hover:bg-red-600", "transition", "duration-300", "shadow-md"
);
deletBnt.innerHTML = `Delete`;
let img = key.previousElementSibling.previousElementSibling.src;
imagetag.src = img;
let lehekText = key.previousElementSibling.innerHTML;
priceTag.innerHTML = lehekText;
let price = key.previousElementSibling.dataset.set;
let converTing = Number(price);
totalPrice += converTing;
pricetext.innerHTML = `Total Price : ${totalPrice} Taka`
deletBnt.addEventListener("click",()=>{
div.remove();
totalPrice -= converTing;
pricetext.innerHTML = `Total Price : ${totalPrice} Taka`
});
div.appendChild(imagetag);
div.appendChild(priceTag);
div.appendChild(deletBnt)
priceCOntainer.appendChild(div)
});
}); 


