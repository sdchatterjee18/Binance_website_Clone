let menu_items = document.querySelectorAll("#menu-items li");
menu_items.forEach(function (item) {
    item.classList.add("font-semibold", "cursor-pointer");
}
)

const popular = [
    {
        name: "BTC",
        description: "Bitcoin",
        price: "$60,311.14",
        change: "+1.25%",
        icon: "https://bin.bnbstatic.com/image/admin_mgs_image_upload/20201110/87496d50-2408-43e1-ad4c-78b47b448a6a.png"
    },
    {
        name: "ETH",
        description: "Ethereum",
        price: "$1,681.99",
        change: "+2.36%",
        icon: "https://bin.bnbstatic.com/image/admin_mgs_image_upload/20201110/3a8c9fe6-2a76-4ace-aa07-415d994de6f0.png"
    },
    {
        name: "BNB",
        description: "BNB",
        price: "$557.13",
        change: "+0.95%",
        icon: "https://bin.bnbstatic.com/image/admin_mgs_image_upload/20220218/94863af2-c980-42cf-a139-7b9f462a36c2.png"
    },
    {
        name: "SPCXB",
        description: "SpaceX(bStocks)",
        price: "$133.72",
        change: "+0.32%",
        icon: "https://bin.bnbstatic.com/image/admin_mgs_image_upload/20260611/7e8ad4e1-b452-4eca-b533-ef150ba92e0e.png"
    },
    {
        name: "NVDAB",
        description: "NVIDIA(bStocks)",
        price: "$151.23",
        change: "+1.29%",
        icon: "https://bin.bnbstatic.com/image/admin_mgs_image_upload/20260609/1a7dd0c6-e431-4ef3-a19f-4f9b8940712e.png"
    }
];
const newListing = [
    {
        name: "ARTYB",
        description: "iShares Future AI ...",
        price: "$59.04",
        change: "-0.30%",
        icon: "https://bin.bnbstatic.com/image/admin_mgs_image_upload/20261124/2ba65d60-8d60-4c43-a667-bea25aeb61e0.png"
    },
    {
        name: "FRHCB",
        description: "Freedom Holding ...",
        price: "$169.69",
        change: "+0.01%",
        icon: "https://bin.bnbstatic.com/image/admin_mgs_image_upload/20261124/2f5e49e0-d2b9-48b6-8a25-5cb90f5b2b6f.png"
    },
    {
        name: "IBITB",
        description: "iShares Bitcoin Trust ...",
        price: "$33.99",
        change: "+0.24%",
        icon: "https://bin.bnbstatic.com/image/admin_mgs_image_upload/20261124/2ba65d60-8d60-4c43-a667-bea25aeb61e0.png"
    },
    {
        name: "IGVB",
        description: "iShares Expanded Te...",
        price: "$98.10",
        change: "+0.43%",
        icon: "https://bin.bnbstatic.com/image/admin_mgs_image_upload/20261124/2ba65d60-8d60-4c43-a667-bea25aeb61e0.png"
    },
    {
        name: "SOXBB",
        description: "iShares Semicond...",
        price: "$136.11",
        change: "+1.87%",
        icon: "https://bin.bnbstatic.com/image/admin_mgs_image_upload/20261124/2ba65d60-8d60-4c43-a667-bea25aeb61e0.png"
    }
];
const stocks = [
    {
        name: "NVDA",
        description: "NVIDIA Corporation...",
        price: "$149.81",
        change: "+0.33%",
        icon: "https://bin.bnbstatic.com/static/stock/NVDA.png"
    },
    {
        name: "MU",
        description: "Micron Technology, Inc...",
        price: "$645.58",
        change: "+7.57%",
        icon: "https://bin.bnbstatic.com/static/stock/MU.png"
    },
    {
        name: "ANT",
        description: "Anthropic, PBC",
        price: "$91.41",
        change: "+10.33%",
        icon: "https://bin.bnbstatic.com/static/stock/ANT%20-f706.jpg"
    },
    {
        name: "TSLA",
        description: "Tesla, Inc. Common ...",
        price: "$398.79",
        change: "+4.91%",
        icon: "https://bin.bnbstatic.com/static/stock/TSLA-de59.png"
    },
    {
        name: "AMD",
        description: "Advanced Micro Devi...",
        price: "$422.75",
        change: "+4.10%",
        icon: "https://bin.bnbstatic.com/static/stock/AMD.png"
    }
];

const commodities = [
    {
        name: "NVDA",
        description: "NVIDIA Corporation...",
        price: "$149.81",
        change: "+0.33%",
        icon: "https://bin.bnbstatic.com/static/stock/NVDA.png"
    },
    {
        name: "MU",
        description: "Micron Technology, Inc...",
        price: "$645.58",
        change: "+7.57%",
        icon: "https://bin.bnbstatic.com/static/stock/MU.png"
    }
];
const tabsData = {
    "popular": popular,
    "newListing": newListing,
    "stocks": stocks,
    "commodities": commodities
};
const tabButtons = document.querySelectorAll(".tab-btn");
tabButtons.forEach(button => {
    button.addEventListener("click", function () {
        const selectedTab = this.dataset.tab;
        DisplayData(tabsData[selectedTab]);
    });

});
function DisplayData(array) {
    const container = document.getElementById("data-container");
    container.innerHTML = "";
    array.forEach(
        function (item) {
            const row = document.createElement("div");
            row.classList.add("flex", "items-center", "relative");

            const details = document.createElement("div");
            details.classList.add("h-full", "w-[47%]", "flex", "items-center", "gap-[5px]");

            const icon = document.createElement("img");
            icon.src = item.icon;
            icon.classList.add("h-[27px]", "w-[27px]", "rounded-[50%]");

            const name = document.createElement("p");
            name.innerHTML = item.name;
            name.classList.add("font-['Inter']", "text-white", "font-semibold", "text-[15px]");

            const description = document.createElement("p");
            description.innerHTML = item.description;
            description.classList.add("font-['Inter']", "text-[#848E9C]", "text-[13px]");

            const priceHolder = document.createElement("div");
            priceHolder.classList.add("w-[20%]", "h-full", "ml-[26px]");

            const price = document.createElement("p");
            price.innerHTML = item.price;
            price.classList.add("font-['Inter']", "text-white", "font-semibold", "text-[14px]", "text-right",);

            const change = document.createElement("p");
            change.innerHTML = item.change;
            if (item.change.startsWith("-")) {
                change.classList.add("text-red-500", "font-['Inter']", "font-semibold", "text-[15px]", "text-right", "absolute", "right-0");
            }
            else {
                change.classList.add("font-['Inter']", "text-emerald-400", "font-semibold", "text-[14px]", "text-right", "absolute", "right-0");
            }

            container.appendChild(row);
            row.appendChild(details);
            row.appendChild(priceHolder);
            row.appendChild(change);
            details.appendChild(icon);
            details.appendChild(name);
            details.appendChild(description);
            priceHolder.appendChild(price);
        }
    )
}
DisplayData(popular);