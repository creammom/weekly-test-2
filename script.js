
const showBtn = document.querySelector(".txt_box.show");
const hideBtn = document.querySelector(".txt_box.hide");

const answer = document.querySelector(".answer_box_bot");
const questionText = document.querySelector("#questionText");
const answerText = document.querySelector("#answerText");

const numbers = document.querySelectorAll(".q_numbox .num");

const prevBtn = document.querySelector(".txt_box.prev");
const nextBtn = document.querySelector(".txt_box.next");


// ===================================
// 1. 78개 문제 데이터
// ===================================



// 1번 문제 실제 질문과 정답

const questionData = [];

questionData[0] = {
    question: "1-1. 실손의료비 보험은 왜 필요한가요?",
    answer: "실손의료비 보험은 가장 기본적인 치료비를 보장해주는 보험으로서 자기부담금이 있으며,\n지출한 병원비의 일부를 보장하는 가장 중요한 보험이기 때문에 꼭 가입이 필요합니다."
};

questionData[1] = {
    question: "1-2. 5세대 실손의료비보험에 대해서 설명해 주세요. (특징, 구성, 보장, 한도, 자부담 등)",
    answer: "급여 및 비급여(중증)는 입원 연간 5천만원 / 통원 회당 20만원 한도 내에서 보장되고,\n비급여 3종은 보장별 금액이 상이합니다.\n또한 비급여(비중증)는 입원 연간 1천만원 / 통원 일당 20만원 한도 내에서 보장되고,\n비급여 MRI/MRA는 200만원 한도 내에서 보장하며 비급여 도수치료, 체외충격파, 비급여 주사제는 보상에서 제외됩니다.\n자기부담금은 급여 20%, 비급여(중증) 30%, 비급여(비중증) 50%이고 1년 갱신에 5년 주기 재가입 주기로 이루어져 있습니다."
};

questionData[2] = {
    question: "2. 실손은 잘 가입되어 있는 고객이 종합보험이 필요로 한가요?",
    answer: "실손은 가장 기본적인 치료비를 보장해주는 보험이며 자기부담금이 발생하고,\n실손에서 보장하지 않는 치료비(제왕절개 등)와 생활비, 간병비 등을 보장하기 위해서 진단비 및 수술비 등을 보장하는 종합보험이 필요합니다."
};

questionData[3] = {
    question: "3-1. 3대 진단비가 무엇이며 왜 중요한가요?",
    answer: "3대 진단비는 지출한 병원비와 상관없이 진단 시 가입할 때 보장금액에 따라 정해진 금액을 보장해주는 보험입니다.\n실손은 갱신형 상품이라 연령이 인상함에 따라 위험률이 증가하기 때문에 계속해서 보험료가 상승하여 노년기에는 유지하기 힘들 수 있기 때문에 3대 진단비가 필요합니다."
};

questionData[4] = {
    question: "3-2. 3대 진단비를 가입할 때 고려해야 하는 내용은 무엇인가요?",
    answer: "건강검진 및 의료 기술 발달로 인해 조기 발견율이 높아져 뇌, 심장 진단비는 가장 넓은 범위를 보장하는 특약으로 가입해야 합니다.\n뇌 관련된 진단비는 뇌혈관 특약을 추천해 드리고,\n심장 관련 진단비는 부정맥 및 심부전 등을 보장하는 확대 심장 질환 진단비와 허혈성심장 질환 진단비 특약을 함께 준비하는 것을 추천해 드립니다."
};

questionData[5] = {
    question: "4-1. 수술비 보험이 꼭 필요한가요?",
    answer: "의료기술이 발달함으로써 그에 대한 비용도 높아지기 때문에 1회 지급되는 진단비로는 부족하기 때문에 수술비 보험이 필요합니다."
};

questionData[6] = {
    question: "4-2. 수술비 내용이 무엇이 있으며 어떠한 기준으로 가입을 추천하시나요?",
    answer: "수술비에는 질병/상해 수술비와 1~5종 수술비, 뇌/심 수술비가 있으며,\n뇌 수술비는 넓은 범위를 보장하는 뇌출혈로 준비하시고 심 수술비는 허혈성심장질환 수술비로 준비하는 것을 추천드립니다."
};

questionData[7] = {
    question: "4-3. 관혈수술과 비관혈수술의 차이가 무엇인가요?",
    answer: "관혈수술은 수술 부위를 노출시켜서 눈으로 직접 보며 수술하는 것이고,\n비관혈수술은 피부 절개 없이 진행되는 수술로 대표적으로는 내시경, 카테터, 신의료수술이 있습니다."
};

questionData[8] = {
    question: "5. 후유장해 특약이란 무엇인가요?",
    answer: "후유장해는 치료가 마무리된 후 신체에 남아있는 정신 또는 육체의 영구적인 훼손 및 기능 상실을 말하며,\n일시적인 경우는 제외됩니다."
};

questionData[9] = {
    question: "6-1. 갱신형과 비갱신형의 차이가 무엇인가요?",
    answer: "갱신형은 가입 시 비갱신형보다 저렴하지만 보장받는 기간 동안 납입해야 하며 계속해서 보험료가 변동됩니다.\n보통 연령이 인상됨에 따라 위험률이 증가하여 상승하기 때문에 비갱신형보다 더 많은 보험료를 납입해야 합니다.\n비갱신형은 갱신형보다 가입 시 보험료가 비싸지만 동일한 보험료를 일정 기간 납부하면 이후 보험료 납입 없이 보장을 받을 수 있는 차이점이 있습니다."
};

questionData[10] = {
    question: "6-2. 30세 기준, 종합보험 가입 시 갱신형과 비갱신형 중 어떠한 보험을 추천하나요?",
    answer: "조금이라도 나이가 젊을 때 저렴한 보험료로 소득 기간에 보험료를 모두 납입하고,\n소득이 없을 시 보험료 납입 없이 보장받을 수 있는 비갱신형을 추천합니다."
};

questionData[11] = {
    question: "7-1. 종합보험에서 표준형과 무해지환급형이 무엇인가요?",
    answer: "표준형은 납입기간에 해지 시 해지환급금이 있는 보험이고,\n무해지환급형은 납입기간에 해지 시 해지환급금이 없는 보험입니다."
};

questionData[12] = {
    question: "7-2. 30세 기준 가입 시 표준형과 무해지환급형 중 어떠한 보험을 추천하나요?",
    answer: "표준형이나 무해지환급형 모두 해지 시 보장이 사라지는 것은 동일하지만,\n암, 뇌, 심장 등의 보장은 장기적으로 유지가 필요한 보장이기 때문에 동일한 보장일 때 보험료가 더 저렴한 무해지환급형으로 가입하는 것을 추천합니다."
};

questionData[13] = {
    question: "8-1. 종합보험 가입 시 20년납과 30년납의 각각의 장단점이 무엇인가요?",
    answer: "20년납은 월보험료가 30년납보다 비싸고 총 납입 보험료는 30년납 대비 적으며,\n30년납은 월보험료가 20년납보다 저렴하고 총 납입보험료는 20년납 대비 많습니다."
};

questionData[14] = {
    question: "8-2. 20년납과 30년납 중 무엇을 추천하나요?",
    answer: "저라면 경제 활동을 하는 시기에 납입을 완료할 수 있으며,\n총 납입 보험료도 30년납보다 상대적으로 적게 내는 20년납을 추천합니다."
};

questionData[15] = {
    question: "9-1. 삼성리빙케어 보험이 무엇인가요?",
    answer: "삼성리빙케어 보험은 삼성생명에서 판매되었던 CI보험으로,\n중대한 질병으로 진단 시 사망보험금의 일부를 선지급하는 보험입니다."
};

questionData[16] = {
    question: "9-2. 해당 보험을 보완하는 3가지 방법은 무엇인가요?",
    answer: "이 보험은 중대한 암, 뇌, 심을 보장하기에 일반암 진단비와 뇌혈관질환, 허혈성심장질환 진단비로 준비하고,\n질병 및 상해 수술비도 함께 준비하는 방법이 있습니다."
};

questionData[17] = {
    question: "10-1. 유사암 진단비가 무엇인가요?",
    answer: "유사암 진단비에는 갑상선암, 경계성종양, 기타피부암, 제자리암이 있습니다."
};

questionData[18] = {
    question: "10-2. 통합암진단비가 무엇이며 일반암진단비와 어떻게 다른가요?",
    answer: "통합암 진단비는 최초 1회만 지급되는 일반암 진단비와 달리,\n암을 소화기관, 호흡기관 등 기관별로 그룹화하여 그룹당 1회 보장하는 것을 말합니다."
};

questionData[19] = {
    question: "11. 면책기간 / 감액기간이 무엇인가요?",
    answer: "면책기간은 보장의 책임을 면제하는 기간으로 보험금을 지급하지 않는 기간이고,\n감액기간은 가입한 보험금을 일정 비율로 감액하여 보험금을 지급하는 기간입니다."
};

questionData[20] = {
    question: "12. 납입면제 / 납입지원이 무엇인가요?",
    answer: "납입면제는 보험사가 정하는 특정 사유가 있을 경우 보험료 납입을 회사가 대신 내주는 보험료 전액 면제이고,\n납입지원은 보험료 일부를 지원해 주는 것입니다."
};

questionData[21] = {
    question: "13. 가족일상배상책임 특약은 무엇인가요?",
    answer: "피보험자가 일상생활 중 고의가 아닌 과실로 타인의 신체 및 재산상의 피해를 입혀 법률상 배상책임을 이행할 때 발생한 손해액을 약관 한도 내에서 처리할 수 있는 특약입니다.\n손해액 범위 내에서 비례 보상되며 가입 한도는 1억원입니다.\n자기부담금은 대물 20만원, 누수 50만원이며 대표적인 사례로는 타인의 휴대폰을 파손시켜 배상할 일이 생기거나,\n집의 누수로 인해 아랫집에 피해가 발생했을 때 실제 손해액에서 자기부담금을 제외한 금액을 보험회사에서 지급합니다."
};

questionData[22] = {
    question: "14. 자동차보험과 운전자보험에서 보상하는 책임은 무엇인가요? 그리고 운전자보험의 핵심 보장 3가지는 무엇인가요?",
    answer: "자동차보험은 교통사고의 민사적인 책임을 처리하며, 대인, 대물, 자기차량손해, 자기신체손해 등을 보장합니다.\n운전자보험은 자동차보험에서 처리되지 않는 교통사고의 형사적, 행정적 책임의 처리를 위한 것으로 피해자 사망 또는 중상해, 12대 중과실에 대한 보장입니다.\n운전자보험의 핵심 보장 3가지로는 교통사고 처리지원금, 변호사 선임비용, 벌금이 있습니다."
};

questionData[23] = {
    question: "15. 일반 종합 건강보험의 알릴의무에 대해 설명하세요. (표준체 알릴의무)",
    answer: "① 3개월 이내에 의심소견, 진단, 치료, 입원, 수술, 투약이 있는 사실\n② 3개월 이내에 마약, 혈압강하제, 신경안정제, 수면제, 각성제, 진통제 복용 사실\n③ 1년 이내에 추가검사(재검사)한 사실\n④ 5년 이내에 입원, 수술, 계속하여 7일 이상 치료, 계속하여 30일 이상 투약이 있는 사실\n⑤ 5년 이내에 11대 질병으로 진단, 치료, 입원, 수술, 투약이 있는 사실"
};

questionData[24] = {
    question: "16-1. 보험을 가입하려고 하는데 심사 결과 부담보 및 할증 결과가 나왔습니다. 부담보와 할증이 무엇인가요?",
    answer: "부담보는 특정 신체 부위나 질병에 대해 일정 기간이나 보험기간 동안 보장하지 않는다는 조건이고,\n할증은 일반 가입자보다 과거 병력으로 위험도가 높을 수 있어 보험료를 더 높게 가입하는 조건입니다."
};

questionData[25] = {
    question: "16-2. 그럼 나중에 부담보 및 할증이 없을 때까지 기다렸다가 보험 가입하는 것이 좋을까요?",
    answer: "부담보나 할증이 없을 때까지 기다리는 동안에 다른 질병이 생길 수도 있으므로,\n유병자 상품으로 가입하시는 것을 추천드립니다."
};



 // ===================================
 // 2. 현재 문제 번호
 // ===================================

let currentNumber = 1;

// 문제별 사용자 답변 저장 공간
const userAnswers = {};
const userAnswerInput = document.querySelector(".useranswer");

// 답변 작성 여부에 따라 문제 번호 색상 변경
function updateAnsweredNumbers() {
    numbers.forEach((item, index) => {
        if (userAnswers[index + 1] && userAnswers[index + 1].trim() !== "") {
            item.classList.add("answered");
        } else {
            item.classList.remove("answered");
        }
    });
}

// ===================================
// 3. 문제 변경 공통 함수
// ===================================


function changeQuestion(number) {
    if (number < 1 || number > questionData.length) {
        return;
    }

    userAnswers[currentNumber] = userAnswerInput.value;
    updateAnsweredNumbers();

    currentNumber = number;

    const data = questionData[currentNumber - 1];

    questionText.textContent = data.question;
    answerText.textContent = data.answer;

    userAnswerInput.value = userAnswers[currentNumber] || "";

    updateAnsweredNumbers();

    numbers.forEach((item) => {
        item.classList.remove("active");
    });

    numbers[currentNumber - 1].classList.add("active");

    answer.classList.remove("active");

    hideBtn.classList.remove("active");
    showBtn.classList.add("active");
}


// ===================================
// 4. 문제 번호 클릭 기능
// ===================================

numbers.forEach((num, index) => {
    num.addEventListener("click", function() {
        changeQuestion(index + 1);
    });
});


// ===================================
// 5. 이전 문제 버튼
// ===================================

prevBtn.addEventListener("click", function() {

    changeQuestion(currentNumber - 1);

});


// ===================================
// 6. 다음 문제 버튼
// ===================================

nextBtn.addEventListener("click", function() {

    changeQuestion(currentNumber + 1);

});


// ===================================
// 7. 정답 보기 버튼
// ===================================

showBtn.addEventListener("click", function() {

    answer.classList.add("active");

    showBtn.classList.remove("active");
    hideBtn.classList.add("active");

});


// ===================================
// 8. 정답 숨기기 버튼
// ===================================

hideBtn.addEventListener("click", function() {

    answer.classList.remove("active");

    hideBtn.classList.remove("active");
    showBtn.classList.add("active");

});


// ===================================
// 9. 첫 화면 문제 설정
// ===================================

changeQuestion(1);
