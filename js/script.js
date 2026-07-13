// --- 1. 브라우저 로컬 저장소 기반 상태 관리 (Persistence State) ---
const defaultState = {
    heartCount: 13,
    chocoMood: 50,
    poodleProfile: {
        name: "초코 (choco)",
        breed: "푸들 (poodle)",
        age: "13세",
        personality: "잔머리 많은 악동, 모든 사람에게 들러붙는 껌딱지",
        hobby: "인형 뜯기"
    },
    photoUrls: {
        chocoMain: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=800",
        idcardChoco: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&q=80&w=800",
        likes1: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=400",
        likes2: "https://images.unsplash.com/photo-1541599540903-216a46ca1ad0?auto=format&fit=crop&q=80&w=400",
        dislikes1: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=400",
        dislikes2: "https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?auto=format&fit=crop&q=80&w=400",
        pose1: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&q=80&w=400",
        pose2: "https://images.unsplash.com/photo-1537151608828-ea2b117b6281?auto=format&fit=crop&q=80&w=400",
        pose3: "https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=400",
        butler: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400"
    }
};

// 기존에 저장된 데이터가 있으면 불러오고 없으면 초기값 세팅
let state = JSON.parse(localStorage.getItem('choco_mpa_state')) || defaultState;

function saveState() {
    localStorage.setItem('choco_mpa_state', JSON.stringify(state));
}

// --- 2. 화면 데이터 동기화 (Render) ---
function renderState() {
    // 하트 개수 업데이트
    const heartCountEl = document.getElementById('homeHeartCount');
    if (heartCountEl) heartCountEl.innerText = state.heartCount;

    // 기분 상태 바 및 텍스트 업데이트
    const moodBar = document.getElementById('poodleMoodBar');
    const moodText = document.getElementById('poodleMoodText');
    if (moodBar && moodText) {
        moodBar.style.width = `${state.chocoMood}%`;
        if (state.chocoMood >= 90) {
            moodText.innerText = "❤️ 완전 행복함! (꼬리 폭발)";
            moodText.className = "text-xs font-black text-rose-500 animate-pulse";
        } else if (state.chocoMood >= 60) {
            moodText.innerText = "😄 기분 좋음! (꼬리 살랑)";
            moodText.className = "text-xs font-black text-emerald-600";
        } else if (state.chocoMood >= 30) {
            moodText.innerText = "😐 보통 상태 (기다림)";
            moodText.className = "text-xs font-black text-amber-700";
        } else {
            moodText.innerText = "🥺 약간 지루함 (간식 요망)";
            moodText.className = "text-xs font-black text-slate-500";
        }
    }

    // 신분증 카드 정보 업데이트
    const cardName = document.getElementById('idcard-name');
    const cardBreed = document.getElementById('idcard-breed');
    const cardAge = document.getElementById('idcard-age');
    const cardPersonality = document.getElementById('idcard-personality');
    const cardHobby = document.getElementById('idcard-hobby');

    if (cardName) cardName.innerText = state.poodleProfile.name;
    if (cardBreed) cardBreed.innerText = state.poodleProfile.breed;
    if (cardAge) cardAge.innerText = state.poodleProfile.age;
    if (cardPersonality) cardPersonality.innerText = state.poodleProfile.personality;
    if (cardHobby) cardHobby.innerText = state.poodleProfile.hobby;

    // 전체 이미지 태그 주소 맞춤 동기화
    for (const [key, url] of Object.entries(state.photoUrls)) {
        const imgEl = document.getElementById(`${key}Img`);
        if (imgEl) imgEl.src = url;
    }
}

// --- 3. 인터랙션 기능 (기분 관리) ---
function interactChoco(action) {
    if (action === 'feed') {
        if (state.chocoMood >= 100) {
            showToast("🧁 배가 불러서 간식을 거부해요! (놀아주세요)");
            return;
        }
        state.chocoMood = Math.min(100, state.chocoMood + 20);
        state.heartCount += 1;
        showToast("🍖 초코가 촉촉한 코를 대고 간식을 뇸뇸 먹었습니다! (하트 +1)");
    } else if (action === 'play') {
        state.chocoMood = Math.min(100, state.chocoMood + 10);
        state.heartCount += 2;
        showToast("🧸 인형 솜을 아낌없이 뜯으며 대흥분 완료! (하트 +2)");
    }
    saveState();
    renderState();
}

// --- 4. 프로필 정보 실시간 에디터 제어 ---
function openProfileEditor() {
    document.getElementById('edit-name').value = state.poodleProfile.name;
    document.getElementById('edit-breed').value = state.poodleProfile.breed;
    document.getElementById('edit-age').value = state.poodleProfile.age;
    document.getElementById('edit-personality').value = state.poodleProfile.personality;
    document.getElementById('edit-hobby').value = state.poodleProfile.hobby;

    document.getElementById('profileEditModal').classList.remove('hidden');
}

function closeProfileEditor() {
    document.getElementById('profileEditModal').classList.add('hidden');
}

function saveProfile() {
    state.poodleProfile.name = document.getElementById('edit-name').value;
    state.poodleProfile.breed = document.getElementById('edit-breed').value;
    state.poodleProfile.age = document.getElementById('edit-age').value;
    state.poodleProfile.personality = document.getElementById('edit-personality').value;
    state.poodleProfile.hobby = document.getElementById('edit-hobby').value;

    saveState();
    renderState();
    closeProfileEditor();
    showToast("🪪 초코의 신분증 데이터가 완벽히 저장 및 동기화되었습니다!");
}

// --- 5. 이미지 URL 변환 제어 ---
let activeTargetImageId = '';

function openPhotoUploader(targetId) {
    activeTargetImageId = targetId;
    const modal = document.getElementById('photoUploadModal');
    document.getElementById('imgUrlInput').value = state.photoUrls[targetId];
    modal.classList.remove('hidden');
}

function closePhotoUploader() {
    document.getElementById('photoUploadModal').classList.add('hidden');
}

function submitNewPhoto() {
    const url = document.getElementById('imgUrlInput').value.trim();
    if (url) {
        state.photoUrls[activeTargetImageId] = url;
        saveState();
        renderState();
        showToast("📸 새로운 이미지 주소가 즉시 바인딩 되었습니다!");
    }
    closePhotoUploader();
}

// --- 6. 호불호 팝업창 제어 ---
function openReactionModal(title, desc, imageId) {
    const modal = document.getElementById('reactionModal');
    const mTitle = document.getElementById('modalTitle');
    const mDesc = document.getElementById('modalDesc');
    const mImg = document.getElementById('modalImg');
    const mTag = document.getElementById('modalTypeTag');
    const mAction = document.getElementById('modalActionBtn');

    mTitle.innerText = title;
    mDesc.innerText = desc;
    mImg.src = state.photoUrls[imageId];

    if (imageId.includes('likes')) {
        mTag.innerText = 'LIKE 💚';
        mTag.className = 'text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-500 text-white';
        mAction.className = 'flex-1 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-semibold text-sm transition-colors';
        mAction.innerText = '산책 더 갈까요? 🥰';
        mAction.onclick = () => { 
            state.heartCount += 3;
            state.chocoMood = Math.min(100, state.chocoMood + 10);
            saveState();
            renderState();
            showToast('초코가 꼬리를 수직으로 세우고 춤춥니다! (하트+3)'); 
            closeReactionModal(); 
        };
    } else {
        mTag.innerText = 'DISLIKE 💔';
        mTag.className = 'text-xs font-bold px-2.5 py-1 rounded-full bg-rose-500 text-white';
        mAction.className = 'flex-1 py-2 bg-rose-500 hover:bg-rose-600 text-white rounded-xl font-semibold text-sm transition-colors';
        mAction.innerText = '안 할 테니 진정해 🥺';
        mAction.onclick = () => { 
            state.heartCount += 1;
            state.chocoMood = Math.max(0, state.chocoMood - 5);
            saveState();
            renderState();
            showToast('꼭 껴안아 주었습니다. (하트+1)'); 
            closeReactionModal(); 
        };
    }

    modal.classList.remove('hidden');
}

function closeReactionModal() {
    document.getElementById('reactionModal').classList.add('hidden');
}

// --- 7. 모바일 메뉴 토글 ---
function toggleMobileMenu() {
    document.getElementById('mobileMenu').classList.toggle('hidden');
}

// --- 8. 커스텀 논블로킹 토스트 알림 ---
function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = "bg-slate-900/90 text-white text-xs md:text-sm font-semibold px-4 py-3 rounded-xl shadow-xl border border-white/10 flex items-center gap-2 transform translate-y-2 opacity-0 transition-all duration-300 pointer-events-auto max-w-sm";
    toast.innerHTML = `<span>🐾</span> <span>${message}</span>`;
    
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.remove('translate-y-2', 'opacity-0');
    }, 50);

    setTimeout(() => {
        toast.classList.add('translate-y-2', 'opacity-0');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// --- 9. 헤더 활성화 상태 자동 표기 (MPA 전용) ---
function highlightActiveNav() {
    const path = window.location.pathname;
    const pageName = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
    
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        const targetPage = btn.getAttribute('data-page');
        if (targetPage === pageName) {
            btn.classList.add('text-poodle-accent', 'bg-white/15', 'font-black');
        } else {
            btn.classList.remove('text-poodle-accent', 'bg-white/15', 'font-black');
        }
    });
}

// 각 HTML 페이지가 완전히 로드되었을 때 공통 실행
window.addEventListener('DOMContentLoaded', () => {
    highlightActiveNav();
    renderState();
});
