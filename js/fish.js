// 魚泳がせてる
const fishes = document.querySelectorAll(".fish-item");

fishes.forEach((fish) => {

    const fishImg = fish.querySelector(".fish");

    let x = fish.offsetLeft;
    const startX = x;
    const baseY = fish.offsetTop;

    let speed = Math.random() * 0.3 + 0.2;

    if (Math.random() < 0.5) {
        speed *= -1;
    }

    const moveRange = Math.random() * 50 + 50;

    const amplitude = Math.random() * 5 + 3;
    const frequency = Math.random() * 0.01 + 0.005;

    function swim() {

        x += speed;

        if (x > startX + moveRange) {
            speed *= -1;
        }

        if (x < startX - moveRange) {
            speed *= -1;
        }

        // 泳ぐ方向に合わせて向きを変える
        if (speed > 0) {
            fishImg.style.transform = "scaleX(-1)";
        } else {
            fishImg.style.transform = "scaleX(1)";
        }

        fish.style.left = x + "px";

        fish.style.top =
            baseY + Math.sin(x * frequency) * amplitude + "px";

        requestAnimationFrame(swim);
    }

    swim();
});

/* ========================================
   一層目：魚・吹き出しの長押し
======================================== */

const themeFishes = document.querySelectorAll(".theme-fish1, .theme-fish2, .theme-fish3, .theme-fish4, .theme-fish5, .theme-fish6");

themeFishes.forEach((fishItem) => {

    let pressTimer;

    // 魚または吹き出しを取得
    const fish = fishItem.querySelector(".fish");
    const bubble = fishItem.querySelector(".bubble");


    function startLongPress() {

    pressTimer = setTimeout(() => {

        const modal =
        document.querySelector("#themeModal");

        const usernameElement =
            fishItem.querySelector(".username");

        const textElement =
            fishItem.querySelector(".bubble p");


        const username =
            usernameElement
                ? usernameElement.textContent.trim()
                : "";

        const text =
            textElement
                ? textElement.textContent.trim()
                : "";

        const fishImage =
        fishItem.querySelector(".fish");

        const modalFish =
            document.querySelector(".modal-fish");

        if (fishImage && modalFish) {
            modalFish.src = fishImage.src;
        }

        console.log("ユーザー名：", username);
        console.log("投稿内容：", text);

        const modalUsername =
        document.querySelector(".modal-username");

        const modalText =
        document.querySelector(".modal-text");

        modalUsername.textContent = username;
        modalText.textContent = text;


        /* =================================
        ブルブル開始
        ================================= */

        fishItem.classList.add("catching");


        /* =================================
        0.5秒後にモーダルを開く
        ================================= */

        setTimeout(() => {

            fishItem.classList.remove("catching");

            modal.classList.add("active");

        }, 500);
    }, 700);

    }

    function cancelLongPress() {

        clearTimeout(pressTimer);

        // ブルブルを止める
        fishItem.classList.remove("catching");

    }

    // 魚を長押し
    fish.addEventListener("pointerdown", startLongPress);
    fish.addEventListener("pointerup", cancelLongPress);
    fish.addEventListener("pointerleave", cancelLongPress);
    fish.addEventListener("pointercancel", cancelLongPress);


    // 吹き出しを長押し
    bubble.addEventListener("pointerdown", startLongPress);
    bubble.addEventListener("pointerup", cancelLongPress);
    bubble.addEventListener("pointerleave", cancelLongPress);
    bubble.addEventListener("pointercancel", cancelLongPress);

});




// 二層目のアイコンをクリックしたら表示する
document.addEventListener("DOMContentLoaded", () => {

    const iconBubbles = document.querySelectorAll(".icon-bubble");

    console.log("アイコンの数：", iconBubbles.length);

    iconBubbles.forEach((icon) => {

        icon.addEventListener("click", () => {

            console.log("アイコンがクリックされました");

            const fishItem = icon.closest(".fish-item");

            fishItem.classList.add("interest-open");

        });

    });

});


/* ========================================
   モーダルを閉じる
======================================== */

const themeModal =
    document.querySelector("#themeModal");


themeModal.addEventListener("click", (event) => {

    // 背景部分をクリックしたときだけ閉じる
    if (event.target === themeModal) {

        themeModal.classList.remove("active");

    }

});



/* ========================================
   一層目：リアクション選択
======================================== */

const reactionBtns =
    document.querySelectorAll(".reaction-btn");

reactionBtns.forEach((button) => {

    button.addEventListener("click", () => {

        const reaction =
            button.dataset.reaction;

        console.log("選択したリアクション：", reaction);

    });

});




/* ========================================
   二層目：魚・詳細吹き出しの長押し
======================================== */

const interestFishes = document.querySelectorAll(
    ".interest-fish1, .interest-fish2, .interest-fish3, .interest-fish4, .interest-fish5, .interest-fish6"
);

interestFishes.forEach((fishItem) => {

    let pressTimer;

    const fish = fishItem.querySelector(".fish");
    const bubble = fishItem.querySelector(".interest-bubble");


    function startLongPress() {

        pressTimer = setTimeout(() => {

            console.log("二層目を長押ししました");


            /* =================================
               情報を取得
            ================================= */

            const username =
                fishItem.querySelector(".interest-bubble .username");

            const title =
                fishItem.querySelector(".interest-bubble p");

            const detail =
                fishItem.dataset.detail;

            const image =
                fishItem.dataset.image;

            const people =
                fishItem.dataset.people;

            const days =
                fishItem.dataset.days;


            /* =================================
               モーダルに情報を入れる
            ================================= */

            document.querySelector("#interestModalUsername")
                .textContent = username
                ? username.textContent.trim()
                : "";

            document.querySelector("#interestModalTitle")
                .textContent = title
                ? title.textContent.trim()
                : "";

            document.querySelector("#interestModalDetail")
                .textContent = detail || "";


            /* =================================
               投稿画像
            ================================= */

            const modalImage =
                document.querySelector("#interestModalImage");

            if (image) {

                modalImage.src = image;
                modalImage.style.display = "block";

            } else {

                modalImage.style.display = "none";

            }


            /* =================================
               募集人数
            ================================= */

            document.querySelector("#interestModalPeople")
                .textContent = people || "";


            /* =================================
               掲載終了まで
            ================================= */

            document.querySelector("#interestModalDays")
                .textContent = days || "";


            /* =================================
               押した魚と同じ魚を表示
            ================================= */

            const modalFish =
                document.querySelector("#interestModalFish");

            if (modalFish && fish) {
                modalFish.src = fish.src;
            }


            /* =================================
               ブルブル開始
            ================================= */

            fishItem.classList.add("catching");


            /* =================================
               0.5秒後にモーダル
            ================================= */

            setTimeout(() => {

                fishItem.classList.remove("catching");

                const modal =
                    document.querySelector("#interestModal");

                modal.classList.add("active");

            }, 500);


        }, 700);

    }


    function cancelLongPress() {

        clearTimeout(pressTimer);

    }


    /* =================================
       魚を長押し
    ================================= */

    fish.addEventListener(
        "pointerdown",
        startLongPress
    );

    fish.addEventListener(
        "pointerup",
        cancelLongPress
    );

    fish.addEventListener(
        "pointerleave",
        cancelLongPress
    );

    fish.addEventListener(
        "pointercancel",
        cancelLongPress
    );


    /* =================================
       詳細吹き出しを長押し
    ================================= */

    bubble.addEventListener(
        "pointerdown",
        startLongPress
    );

    bubble.addEventListener(
        "pointerup",
        cancelLongPress
    );

    bubble.addEventListener(
        "pointerleave",
        cancelLongPress
    );

    bubble.addEventListener(
        "pointercancel",
        cancelLongPress
    );

});

const interestModal = document.querySelector("#interestModal");

interestModal.addEventListener("click", (event) => {
    if (event.target === interestModal) {
        interestModal.classList.remove("active");
    }
});