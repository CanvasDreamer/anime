// ==================== ULTIMATE ANIME VERSE ====================
// ТВОЯ ЛИЧНАЯ КОЛЛЕКЦИЯ — 109 АНИМЕ С ДУШОЙ
// СОБРАНО ВРУЧНУЮ, С ЛЮБОВЬЮ И УВАЖЕНИЕМ

class UltimateAnimeLibrary {
    constructor() {
        this.animeList = this.loadAnime();
        this.userData = this.loadUserData();
        this.currentEditId = null;
        this.currentView = 'columns';
        this.charts = {};
        this.selectedRating = null;
        this.selectedGenres = [];
        this.init();
    }

    init() {
        this.cacheDOM();
        this.bindEvents();
        this.initCharts();
        this.render();
        this.displayUserInfo();
        this.setupRatingStars();
        this.setupGenreTags();
        this.updateStats();
        this.updateAchievements();
    }

    cacheDOM() {
        this.animeForm = document.getElementById('anime-form');
        this.searchInput = document.getElementById('search-anime');
        this.cancelEditBtn = document.getElementById('cancel-edit');
        
        this.titleRuInput = document.getElementById('anime-title-ru');
        this.titleEnInput = document.getElementById('anime-title-en');
        this.urlInput = document.getElementById('anime-url');
        this.studioInput = document.getElementById('anime-studio');
        this.yearInput = document.getElementById('anime-year');
        this.episodesInput = document.getElementById('anime-episodes');
        this.statusSelect = document.getElementById('anime-status');
        this.personalNotesInput = document.getElementById('anime-personal-notes');
        
        this.watchingList = document.getElementById('watching-list');
        this.wantList = document.getElementById('want-list');
        this.watchedList = document.getElementById('watched-list');
        this.otherList = document.getElementById('other-list');
        this.emptyState = document.getElementById('empty-state');
        
        this.totalAnimeSpan = document.getElementById('total-anime');
        this.totalAnimeHeader = document.getElementById('total-anime-header');
        this.watchingCountSpan = document.getElementById('watching-count');
        this.wantCountSpan = document.getElementById('want-count');
        this.watchedCountSpan = document.getElementById('watched-count');
        this.otherCountSpan = document.getElementById('other-count');
        this.wantCountHeader = document.getElementById('want-count-header');
        this.avgRatingSpan = document.getElementById('avg-rating');
        this.uniqueStudiosSpan = document.getElementById('unique-studios');
        this.totalHoursSpan = document.getElementById('total-hours');
        this.totalEpisodesSpan = document.getElementById('total-episodes');
        this.watchedPercent = document.getElementById('watched-percent');
        
        this.heroGreeting = document.getElementById('hero-greeting');
        
        this.columnsView = document.getElementById('columns-view');
        this.gridView = document.getElementById('grid-view');
        this.listView = document.getElementById('list-view');
        
        this.achievementsList = document.getElementById('achievements-list');
        
        this.detailModal = document.getElementById('anime-detail-modal');
        this.detailContainer = document.querySelector('.anime-detail-container');
        
        this.randomResult = document.getElementById('random-result');
    }

    bindEvents() {
        this.animeForm.addEventListener('submit', (e) => this.handleSubmit(e));
        this.searchInput.addEventListener('input', () => this.render());
        this.cancelEditBtn.addEventListener('click', () => this.cancelEdit());
        
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchView(e));
        });
        
        const randomBtn = document.getElementById('random-anime-btn');
        if (randomBtn) {
            randomBtn.addEventListener('click', () => this.showRandomAnime());
        }
        
        document.querySelectorAll('.close').forEach(btn => {
            btn.addEventListener('click', () => {
                this.detailModal.style.display = 'none';
            });
        });
        
        window.addEventListener('click', (e) => {
            if (e.target === this.detailModal) {
                this.detailModal.style.display = 'none';
            }
        });
    }

    setupRatingStars() {
        const starsContainer = document.getElementById('rating-stars');
        if (!starsContainer) return;
        
        starsContainer.innerHTML = '';
        for (let i = 1; i <= 10; i++) {
            const star = document.createElement('span');
            star.innerHTML = '☆';
            star.dataset.rating = i;
            star.style.cursor = 'pointer';
            star.style.fontSize = '24px';
            star.style.color = '#ffd700';
            star.addEventListener('click', (e) => {
                e.stopPropagation();
                const rating = parseInt(e.target.dataset.rating);
                document.querySelectorAll('#rating-stars span').forEach((s, index) => {
                    s.innerHTML = index < rating ? '★' : '☆';
                });
                this.selectedRating = rating;
            });
            starsContainer.appendChild(star);
        }
    }

    setupGenreTags() {
        const genreTags = document.getElementById('genre-tags');
        if (!genreTags) return;
        
        const genres = [
            'shonen', 'shojo', 'seinen', 'slice-of-life', 
            'fantasy', 'scifi', 'romance', 'comedy', 'drama', 'horror'
        ];
        
        const genreNames = {
            'shonen': '🔥 Сёнэн', 'shojo': '💖 Сёдзё', 'seinen': '🥋 Сэйнэн',
            'slice-of-life': '☕ Повседневность', 'fantasy': '⚔️ Фэнтези', 
            'scifi': '🚀 Sci-Fi', 'romance': '💕 Романтика', 'comedy': '😄 Комедия',
            'drama': '🎭 Драма', 'horror': '👻 Хоррор'
        };
        
        genreTags.innerHTML = '';
        this.selectedGenres = [];
        
        genres.forEach(genre => {
            const tag = document.createElement('span');
            tag.className = 'genre-tag';
            tag.textContent = genreNames[genre];
            tag.addEventListener('click', () => {
                tag.classList.toggle('selected');
                if (tag.classList.contains('selected')) {
                    this.selectedGenres.push(genre);
                } else {
                    this.selectedGenres = this.selectedGenres.filter(g => g !== genre);
                }
            });
            genreTags.appendChild(tag);
        });
    }

    loadAnime() {
        const saved = localStorage.getItem('ultimate-anime');
        if (saved) {
            return JSON.parse(saved);
        }
        
        // ========== ТВОЯ КОЛЛЕКЦИЯ ==========
        return [
            // ПРОСМОТРЕНО (НО ЖДУ ПРОДОЛЖЕНИЕ)
            { id: 1, title: 'Злодейка 99 уровня', url: 'https://jut.su/reijou-level-99/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено, жду продолжение' },
            { id: 2, title: 'Неразумный ангел в танце с демоном', url: 'https://jut.su/oroka-na-tenshi/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено, жду продолжение' },
            { id: 3, title: 'Седьмая жизнь злодейки: узы вражды', url: 'https://jut.su/loop-7-kaime/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено, жду продолжение' },
            { id: 4, title: 'Такт Опус. Судьба', url: 'https://jut.su/takt-op-destiny/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 5, title: 'Чёрный призыватель', url: 'https://jut.su/kuro-no-shoukanshi/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 6, title: 'Святая троица: мечи, магия, школа', url: 'https://jut.su/seiken-tsukai/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 7, title: 'Заботливая 800-летняя жена!', url: 'https://jut.su/sewayaki-kitsune/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 8, title: 'Моя реинкарнация в отомэ-игре в качестве главной злодейки 2 сезон', url: 'https://jut.su/otomes-game/season-2/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено, жду продолжение' },
            { id: 9, title: 'Мастер демонического клинка из академии Святого Меча', url: 'https://jut.su/seiken-gakuin/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 10, title: 'Класс для героев', url: 'https://jut-su.in/10101-eiyuu-kyoushitsu.html', episodes: '?', status: 'watched', notes: 'Просмотрено' },
            { id: 11, title: 'На самом ли деле я самый сильный?', url: 'https://jut.su/ore-saikyou-deshita/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 12, title: 'Девочка, которая видит это', url: 'https://jut.su/mieruko-chan/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 13, title: 'Ненасытный Берсерк', url: 'https://jut.su/boushoku-no-berserk/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 14, title: 'Джульетта из школы-интерната', url: 'https://jut.su/gakkou-no-juliet/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 15, title: 'Убийца гоблинов 2 сезон', url: 'https://jut.su/goblin-slayer/season-2/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено, жду продолжение' },
            { id: 16, title: 'Моя возлюбленная забыла свои очки', url: 'https://jut.su/megane-wo-wasureta/episode-13.html', episodes: '13', status: 'watched', notes: 'Просмотрено' },
            { id: 17, title: 'Домекано', url: 'https://jut.su/domestic-kanojo/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 18, title: 'Тетрадь смерти', url: 'https://jut.su/bookofd/episode-37.html', episodes: '37', status: 'watched', notes: 'Просмотрено, легенда' },
            { id: 19, title: 'Месть Масамунэ-куна 2 сезон', url: 'https://jut.su/masamune-kun-no-revenge/season-2/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 20, title: 'Хоримия 2 сезон', url: 'https://jut.su/horimiya/season-2/episode-13.html', episodes: '13', status: 'watched', notes: 'Просмотрено' },
            { id: 21, title: 'Больше чем пара, меньше чем любовники', url: 'https://jut.su/fuukooi/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 22, title: 'Адский рай', url: 'https://jut.su/jigokuraku/episode-13.html', episodes: '13', status: 'watched', notes: 'Просмотрено' },
            { id: 23, title: 'Предсмертный список зомби', url: 'https://jut.su/zom-100/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 24, title: 'Токийские мстители 3 сезон', url: 'https://jut.su/tokyo-reveengers/season-3/episode-13.html', episodes: '13', status: 'watched', notes: 'Просмотрено, жду продолжение' },
            { id: 25, title: 'Из мечтателя в реалиста', url: 'https://jut.su/yumemiru-danshi/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 26, title: 'Восхождение в тени 2 сезон', url: 'https://jut.su/kage-no-jitsuryokusha/season-2/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено, жду продолжение' },
            { id: 27, title: 'Человек-бензопила', url: 'https://jut.su/chaainsaw-man/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено, жду продолжение' },
            { id: 28, title: 'Акудама драйв', url: 'https://jut.su/akudama-drive/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 29, title: 'Укротитель зверей и девочка-кошка', url: 'https://jut.su/beast-tamer/episode-13.html', episodes: '13', status: 'watched', notes: 'Просмотрено' },
            { id: 30, title: 'Девушки и танки', url: 'https://jut.su/girls-and-panzer/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 31, title: 'Другая', url: 'https://jut.su/anoother/episode-13.html', episodes: '13', status: 'watched', notes: 'Просмотрено' },
            { id: 32, title: 'Ангел по соседству', url: 'https://jut.su/otonaari-no-tenshi/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 33, title: 'Я побрился и приютил старшеклассницу', url: 'https://jut.su/hige-wo-soru/episode-13.html', episodes: '13', status: 'watched', notes: 'Просмотрено' },
            { id: 34, title: 'Опытная ты и неопытный я', url: 'https://jut.su/keikenzumi-na-kimi/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 35, title: 'Несносные пришельцы 2 сезон', url: 'https://jut.su/urusei-yatsura/season-2/episode-23.html', episodes: '23', status: 'watched', notes: 'Просмотрено' },
            { id: 36, title: 'Тирания вооруженных девушек', url: 'https://jut.su/busou-shoujo/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 37, title: 'Реинкарнация безработного 2 сезон', url: 'https://jut.su/mushoku-tensei/season-2/episode-25.html', episodes: '25', status: 'watched', notes: 'Просмотрено, жду продолжение' },
            { id: 38, title: 'Читер со второго уровня', url: 'https://jut.su/lv2-kara-cheat/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 39, title: 'Клинок, рассекающий демонов 5 сезон', url: 'https://jut.su/kime-no-yaiba/season-5/episode-8.html', episodes: '8+', status: 'watched', notes: 'Просмотрено, жду продолжение' },
            { id: 40, title: 'Ради своей дочери я смогу победить даже короля демонов', url: 'https://jut.su/uchi-no-ko/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 41, title: 'Ванпанчмен 2 сезон', url: 'https://jut.su/onepuunchman/season-2/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено, жду продолжение' },
            { id: 42, title: 'Последний Серафим 2 сезон', url: 'https://jut.su/owari-no-seraph/season-2/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 43, title: 'Гениальный принц. Гайд по уплате госдолга', url: 'https://jut.su/tensai-ouji-no-akaji/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 44, title: 'О моём перерождении в слизь 3 сезон', url: 'https://jut.su/slime-datta-ken/season-3/episode-24.html', episodes: '24', status: 'watched', notes: 'Просмотрено, жду продолжение' },
            { id: 45, title: 'Аля иногда кокетничает со мной по-русски', url: 'https://jut.su/tokidoki-alya/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 46, title: 'Повелитель 4 сезон', url: 'https://jut.su/overlord/season-4/episode-13.html', episodes: '13', status: 'watched', notes: 'Просмотрено, жду продолжение' },
            { id: 47, title: 'Эльфийка-рабыня: жена владыки тьмы', url: 'https://jut.su/elf-wo-yome/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 48, title: 'Сатана на подработке! 2 сезон', url: 'https://jut.su/hataraku-maou-sama/season-2/episode-24.html', episodes: '24', status: 'watched', notes: 'Просмотрено' },
            { id: 49, title: 'Неправильный способ использования исцеляющей магии', url: 'https://jut.su/chiyu-machigatta/episode-13.html', episodes: '13', status: 'watched', notes: 'Просмотрено' },
            { id: 50, title: 'Рандеву с жизнью 5 сезон', url: 'https://jut.su/date-o-live/season-5/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 51, title: 'У Коми проблемы с общением 2 сезон', url: 'https://jut.su/komi-san-wa/season-2/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 52, title: 'Нежеланно бессмертный авантюрист', url: 'https://jut.su/nozomanu-fushi/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 53, title: 'Непризнанный школой владыка демонов 2 сезон', url: 'https://jut.su/maou-gakuin/season-2/episode-24.html', episodes: '24', status: 'watched', notes: 'Просмотрено' },
            { id: 54, title: 'Семь смертных грехов 6 сезон', url: 'https://jut.su/nanaatsu-no-taizai/season-6/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 55, title: 'Операция: Семейка Ёдзакура', url: 'https://jut.su/yozakura-san-chi/episode-27.html', episodes: '27', status: 'watched', notes: 'Просмотрено' },
            { id: 56, title: 'Моя новая горничная очень подозрительна', url: 'https://jut.su/maid-ga-ayashii/episode-11.html', episodes: '11', status: 'watched', notes: 'Просмотрено' },
            { id: 57, title: 'Ты - горничная', url: 'https://jut.su/kimi-wa-meido/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 58, title: 'Повелитель демонов 2099', url: 'https://jut.su/maou-2099/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 59, title: 'Госпожа Кагуя: в любви как на войне 3 сезон', url: 'https://jut.su/kaguya-sama/season-3/episode-17.html', episodes: '17', status: 'watched', notes: 'Просмотрено' },
            { id: 60, title: 'Унеси меня на луну 2 сезон', url: 'https://jut.su/tonikaku-kawaii/season-2/episode-10.html', episodes: '10', status: 'watched', notes: 'Просмотрено' },
            { id: 61, title: 'Этот герой неуязвим, но очень осторожен', url: 'https://jut.su/shinchou-yuusha/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 62, title: 'Магическая битва 2 сезон', url: 'https://jut.su/jujutsu-kaisen/season-2/episode-23.html', episodes: '23', status: 'watched', notes: 'Просмотрено, жду продолжение' },
            { id: 63, title: 'Мэдака Куроива не понимает моей привлекательности', url: 'https://jut.su/kuroiwa-medaka/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 64, title: 'Полное исследование', url: 'https://jut.su/zenshu/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 65, title: 'Я женился на однокласснице, которую ненавидел', url: 'https://jut.su/class-no-daikirai/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 66, title: 'Сладкий лимонад', url: 'https://jut.su/honey-lemon-soda/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 67, title: '100 девушек, которые ну очень сильно тебя любят 2 сезон', url: 'https://jut.su/hyakkano/season-2/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 68, title: 'С нуля: Пособие по выживанию в альтернативном мире 3 сезон', url: 'https://jut.su/re-zerou-kara/season-3/episode-16.html', episodes: '16', status: 'watched', notes: 'Просмотрено, жду продолжение' },
            { id: 69, title: 'Поднятие уровня в одиночку 2 сезон', url: 'https://jut.su/solo-leveling/season-2/episode-13.html', episodes: '13', status: 'watched', notes: 'Просмотрено, жду продолжение' },
            { id: 70, title: 'Этот противный целитель!', url: 'https://jut.su/kono-healer/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 71, title: 'Перерождение мужчины средних лет в дочь дворянина', url: 'https://jut.su/akuyaku-ojisan/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 72, title: 'Атака титанов 4 сезон', url: 'https://ataka-titanov-tv.com/season-4/episode-30/', episodes: '30', status: 'watched', notes: 'Просмотрено, легенда' },
            { id: 73, title: 'Добро пожаловать в Японию, госпожа эльф!', url: 'https://jut.su/youkoso-elf-san/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 74, title: 'Новые врата', url: 'https://jut.su/new-gate/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 75, title: 'Врата: там бьются наши воины 2 сезон', url: 'https://jut.su/gate/season-2/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 76, title: 'Дурочка', url: 'https://jut.su/aho-girl/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 77, title: 'Супер Куб', url: 'https://jut.su/super-cube/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 78, title: 'Этот прекрасный мир 3 сезон', url: 'https://jut.su/kono-subarashii/season-3/episode-13.html', episodes: '13', status: 'watched', notes: 'Просмотрено' },
            { id: 79, title: 'Волчица и пряности 3 сезон', url: 'https://jut.su/ookami-to-koshinryou/season-3/episode-25.html', episodes: '25', status: 'watched', notes: 'Просмотрено' },
            { id: 80, title: 'Хроники Акаши', url: 'https://jut.su/akashic-records/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 81, title: 'Ветролом 2 сезон', url: 'https://jut.su/wind-breaker/season-2/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 82, title: 'Мемуары Ванитаса 2 сезон', url: 'https://jut.su/vanitas-no-caarte/season-2/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 83, title: 'Монолог фармацевта 2 сезон', url: 'https://jut.su/kusuriya-no-hitorigoto/season-2/episode-24.html', episodes: '24', status: 'watched', notes: 'Просмотрено' },
            { id: 84, title: 'Дружба между мужчиной и женщиной?', url: 'https://jut.su/yuujou-wa-seiritsu/episode-12.html', episodes: '12', status: 'watched', notes: 'Просмотрено' },
            { id: 85, title: 'Деятельность бога в мире без богов', url: 'https://rutube.ru/video/47786a141547701b58b4b8f6ad509cd8/', episodes: '?', status: 'watched', notes: 'Просмотрено' },
            { id: 86, title: 'Песнь ночных сов', url: 'https://rutube.ru/video/f0741aecda10c2ce74f85eac82cc71b7/?playlist=594864', episodes: '?', status: 'watched', notes: 'Просмотрено' },
            { id: 87, title: 'Семья шпионов', url: 'https://rutube.ru/video/73ae4ccfc99508d7173ca9b9122ed6ca/', episodes: '?', status: 'watched', notes: 'Просмотрено' },
            { id: 88, title: 'Тёмный демон', url: 'https://jutsu.tv/649-temnyj-demon-i2.html', episodes: '?', status: 'watched', notes: 'Просмотрено' },
            { id: 89, title: 'Доктор Стоун 4 сезон', url: 'https://dr-stone-jut.su/seasons-4-episode-24', episodes: '24', status: 'watched', notes: 'Просмотрено, жду продолжение' },
            { id: 90, title: 'А ты думал, что твоя жена в онлайн-игре на самом деле не девушка?', url: 'https://www.anilibria.tv/release/netoge-no-yome-wa-onnanoko-ja-nai-to-omotta.html', episodes: '?', status: 'watched', notes: 'Просмотрено' },
            
            // СМОТРЮ
            { id: 91, title: 'Ван Пис', url: 'https://one-piece-jut.su/seasons-1-episode-354', episodes: '354+', status: 'watching', notes: 'Смотрю, легенда на веки' },
            
            // ХОЧУ ПОСМОТРЕТЬ
            { id: 92, title: 'Эльфийская песнь', url: 'https://site.yummyani.me/catalog/item/elfijskaya-pesn', episodes: '13', status: 'want', notes: 'Хочу посмотреть, культовый хоррор' }
        ];
    }

    saveAnime() {
        localStorage.setItem('ultimate-anime', JSON.stringify(this.animeList));
        this.updateStats();
        this.updateAchievements();
    }

    loadUserData() {
        const saved = localStorage.getItem('animeUser');
        return saved ? JSON.parse(saved) : { 
            username: 'Аниме-самурай', 
            level: 1, 
            xp: 0, 
            achievements: [] 
        };
    }

    displayUserInfo() {
        if (this.heroGreeting) {
            this.heroGreeting.textContent = `С возвращением, ${this.userData.username}!`;
        }
        
        const level = this.calculateLevel();
        const levelBadge = document.querySelector('.level-badge');
        if (levelBadge) {
            levelBadge.textContent = `LVL ${level.level}`;
        }
        
        const expFill = document.querySelector('.exp-fill');
        if (expFill) {
            expFill.style.width = `${level.progress}%`;
        }
        
        const savedAvatar = localStorage.getItem('userAvatar');
        if (savedAvatar) {
            const avatarImg = document.querySelector('.user-avatar img');
            if (avatarImg) avatarImg.src = savedAvatar;
        }
    }

    calculateStats() {
        const stats = {
            totalAnime: this.animeList.length,
            totalEpisodes: this.animeList.reduce((sum, a) => {
                let eps = 0;
                if (a.episodes) {
                    if (a.episodes.includes('+')) {
                        eps = parseInt(a.episodes) || 0;
                    } else if (a.episodes.includes('-')) {
                        eps = parseInt(a.episodes.split('-')[1]) || 0;
                    } else {
                        eps = parseInt(a.episodes) || 0;
                    }
                }
                return sum + eps;
            }, 0),
            totalHours: this.animeList.reduce((sum, a) => {
                let eps = 0;
                if (a.episodes) {
                    if (a.episodes.includes('+')) {
                        eps = parseInt(a.episodes) || 0;
                    } else if (a.episodes.includes('-')) {
                        eps = parseInt(a.episodes.split('-')[1]) || 0;
                    } else {
                        eps = parseInt(a.episodes) || 0;
                    }
                }
                return sum + (eps * 24 / 60);
            }, 0),
            avgRating: 0,
            genreStats: {},
            studioStats: {}
        };
        
        let ratingSum = 0;
        let ratingCount = 0;
        
        this.animeList.forEach(anime => {
            if (anime.rating) {
                ratingSum += parseInt(anime.rating);
                ratingCount++;
            }
        });
        
        stats.avgRating = ratingCount ? (ratingSum / ratingCount).toFixed(1) : '0.0';
        
        if (this.totalHoursSpan) this.totalHoursSpan.textContent = Math.round(stats.totalHours);
        if (this.totalEpisodesSpan) this.totalEpisodesSpan.textContent = stats.totalEpisodes;
        if (this.avgRatingSpan) this.avgRatingSpan.textContent = stats.avgRating;
        if (this.uniqueStudiosSpan) this.uniqueStudiosSpan.textContent = '0';
        if (this.totalAnimeHeader) this.totalAnimeHeader.textContent = stats.totalAnime;
        
        return stats;
    }

    updateStats() {
        const watching = this.animeList.filter(a => a.status === 'watching').length;
        const want = this.animeList.filter(a => a.status === 'want').length;
        const watched = this.animeList.filter(a => a.status === 'watched').length;
        const other = this.animeList.filter(a => ['dropped', 'onhold', 'rewatching'].includes(a.status)).length;
        const total = this.animeList.length;
        
        if (this.totalAnimeSpan) this.totalAnimeSpan.textContent = total;
        if (this.watchingCountSpan) this.watchingCountSpan.textContent = watching;
        if (this.wantCountSpan) this.wantCountSpan.textContent = want;
        if (this.watchedCountSpan) this.watchedCountSpan.textContent = watched;
        if (this.otherCountSpan) this.otherCountSpan.textContent = other;
        if (this.wantCountHeader) this.wantCountHeader.textContent = want;
        
        if (this.watchedPercent) {
            const percent = total ? Math.round((watched / total) * 100) : 0;
            this.watchedPercent.textContent = percent + '%';
        }
        
        this.calculateStats();
    }

    initCharts() {
        const canvas = document.getElementById('genre-chart');
        if (!canvas || typeof Chart === 'undefined') return;
    }

    handleSubmit(e) {
        e.preventDefault();

        const title = this.titleRuInput.value.trim();
        if (!title) {
            alert('⚠️ Введите название аниме!');
            return;
        }

        let url = this.urlInput ? this.urlInput.value.trim() : '';
        if (url && !this.isValidUrl(url)) {
            alert('⚠️ Введите корректную ссылку (http://...)');
            return;
        }

        const animeData = {
            id: this.currentEditId || Date.now(),
            title: title,
            titleEn: this.titleEnInput ? this.titleEnInput.value.trim() : '',
            url: url || null,
            studio: this.studioInput ? this.studioInput.value.trim() || 'Не указана' : 'Не указана',
            year: this.yearInput ? this.yearInput.value.trim() || 'Не указан' : 'Не указан',
            episodes: this.episodesInput ? this.episodesInput.value.trim() || '?' : '?',
            status: this.statusSelect ? this.statusSelect.value : 'want',
            genre: this.selectedGenres.length ? this.selectedGenres.join(', ') : 'Не указан',
            rating: this.selectedRating || null,
            notes: this.personalNotesInput ? this.personalNotesInput.value.trim() || '' : '',
            dateAdded: new Date().toLocaleDateString(),
            lastUpdated: new Date().toLocaleDateString()
        };

        if (this.currentEditId) {
            const index = this.animeList.findIndex(a => a.id === this.currentEditId);
            if (index !== -1) {
                this.animeList[index] = animeData;
                this.showNotification('✅ Аниме обновлено!');
            }
            this.cancelEdit();
        } else {
            this.animeList.push(animeData);
            this.showNotification('✨ Аниме добавлено!');
        }

        this.saveAnime();
        this.render();
        this.resetForm();
        this.initCharts();
    }

    resetForm() {
        this.animeForm.reset();
        this.selectedRating = null;
        this.selectedGenres = [];
        this.currentEditId = null;
        this.cancelEditBtn.style.display = 'none';
        
        document.querySelectorAll('#rating-stars span').forEach(star => {
            star.innerHTML = '☆';
        });
        
        document.querySelectorAll('.genre-tag').forEach(tag => {
            tag.classList.remove('selected');
        });
    }

    isValidUrl(string) {
        try { new URL(string); return true; } 
        catch (_) { return false; }
    }

    editAnime(id) {
        const anime = this.animeList.find(a => a.id === id);
        if (!anime) return;
        
        this.titleRuInput.value = anime.title || '';
        this.titleEnInput.value = anime.titleEn || '';
        this.urlInput.value = anime.url || '';
        this.studioInput.value = anime.studio !== 'Не указана' ? anime.studio : '';
        this.yearInput.value = anime.year !== 'Не указан' ? anime.year : '';
        this.episodesInput.value = anime.episodes !== '?' ? anime.episodes : '';
        this.statusSelect.value = anime.status || 'want';
        this.personalNotesInput.value = anime.notes || '';
        
        if (anime.rating) {
            document.querySelectorAll('#rating-stars span').forEach((star, index) => {
                star.innerHTML = index < anime.rating ? '★' : '☆';
            });
            this.selectedRating = anime.rating;
        }
        
        this.currentEditId = id;
        this.cancelEditBtn.style.display = 'inline-block';
        this.animeForm.scrollIntoView({ behavior: 'smooth' });
    }

    cancelEdit() {
        this.currentEditId = null;
        this.resetForm();
    }

    deleteAnime(id) {
        if (confirm('🗑️ Удалить это аниме?')) {
            this.animeList = this.animeList.filter(anime => anime.id !== id);
            this.saveAnime();
            this.render();
            this.showNotification('🗑️ Аниме удалено');
            if (this.currentEditId === id) this.cancelEdit();
            this.initCharts();
        }
    }

    viewAnimeDetails(id) {
        const anime = this.animeList.find(a => a.id === id);
        if (!anime || !this.detailModal) return;
        
        this.detailContainer.innerHTML = `
            <div class="anime-detail">
                <div class="detail-info">
                    <h2>${this.escapeHtml(anime.title)}</h2>
                    ${anime.titleEn ? `<p><em>${this.escapeHtml(anime.titleEn)}</em></p>` : ''}
                    
                    <p><strong>📺 Серий:</strong> ${this.escapeHtml(anime.episodes)}</p>
                    
                    ${anime.url ? `
                        <p style="margin-top: 15px;">
                            <strong>🔗 Ссылка:</strong><br>
                            <a href="${this.escapeHtml(anime.url)}" target="_blank" style="display: inline-block; margin-top: 5px; padding: 8px 15px; background: var(--primary); color: white; text-decoration: none; border-radius: 50px;">
                                Перейти к просмотру ↗
                            </a>
                        </p>
                    ` : ''}
                    
                    ${anime.rating ? `<p><strong>⭐ Оценка:</strong> ${'★'.repeat(anime.rating)} (${anime.rating}/10)</p>` : ''}
                    ${anime.notes ? `<p><strong>📝 Заметки:</strong> ${this.escapeHtml(anime.notes)}</p>` : ''}
                    <p><small>📆 Добавлено: ${anime.dateAdded}</small></p>
                </div>
            </div>
        `;
        
        this.detailModal.style.display = 'block';
    }

    searchAnime() {
        const term = this.searchInput.value.toLowerCase().trim();
        if (!term) return this.animeList;
        
        return this.animeList.filter(a => 
            a.title.toLowerCase().includes(term) ||
            (a.notes && a.notes.toLowerCase().includes(term))
        );
    }

    renderColumn(containerId, animeList) {
        const container = document.getElementById(containerId);
        if (!container) return;

        if (animeList.length === 0) {
            container.innerHTML = '<div class="empty-column">✨ Пока ничего нет</div>';
            return;
        }

        container.innerHTML = animeList.map(anime => `
            <div class="anime-card" data-id="${anime.id}">
                <div class="anime-card-header" onclick="animeLibrary.viewAnimeDetails(${anime.id})">
                    <h3>${this.escapeHtml(anime.title)}</h3>
                    <span class="anime-status-badge">
                        ${anime.status === 'watching' ? '📺' : 
                          anime.status === 'want' ? '⏳' : 
                          anime.status === 'watched' ? '✅' : '🔄'}
                    </span>
                </div>
                
                <div class="anime-card-info" onclick="animeLibrary.viewAnimeDetails(${anime.id})">
                    <p><span class="info-label">📺 Серий:</span> ${this.escapeHtml(anime.episodes)}</p>
                    
                    ${anime.url ? `
                        <div style="margin: 8px 0;">
                            <a href="${this.escapeHtml(anime.url)}" target="_blank" class="anime-link" onclick="event.stopPropagation()">
                                🔗 Смотреть
                            </a>
                        </div>
                    ` : ''}
                    
                    ${anime.notes ? `<p class="anime-comment">💬 ${this.escapeHtml(anime.notes)}</p>` : ''}
                </div>
                
                <div class="anime-actions" onclick="event.stopPropagation()">
                    <button class="edit-btn" onclick="animeLibrary.editAnime(${anime.id})">✏️ Править</button>
                    <button class="delete-btn" onclick="animeLibrary.deleteAnime(${anime.id})">🗑️</button>
                </div>
            </div>
        `).join('');
    }

    render() {
        const filtered = this.searchAnime();
        
        const watching = filtered.filter(a => a.status === 'watching');
        const want = filtered.filter(a => a.status === 'want');
        const watched = filtered.filter(a => a.status === 'watched');
        const other = filtered.filter(a => ['dropped', 'onhold', 'rewatching'].includes(a.status));
        
        this.renderColumn('watching-list', watching);
        this.renderColumn('want-list', want);
        this.renderColumn('watched-list', watched);
        this.renderColumn('other-list', other);
        
        if (this.emptyState) {
            this.emptyState.style.display = filtered.length === 0 ? 'block' : 'none';
        }
        
        this.updateStats();
        
        if (this.currentView === 'grid') this.renderGridView();
        if (this.currentView === 'list') this.renderListView();
    }

    renderGridView() {
        if (!this.gridView) return;
        
        this.gridView.innerHTML = this.animeList.map(anime => `
            <div class="grid-item glass-effect" onclick="animeLibrary.viewAnimeDetails(${anime.id})">
                <div class="grid-item-content">
                    <h3>${this.escapeHtml(anime.title)}</h3>
                    <p>${anime.episodes} сер.</p>
                </div>
            </div>
        `).join('');
    }

    renderListView() {
        if (!this.listView) return;
        
        this.listView.innerHTML = `
            <table class="anime-table">
                <thead>
                    <tr>
                        <th>Название</th>
                        <th>Статус</th>
                        <th>Серии</th>
                        <th>Ссылка</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    ${this.animeList.map(anime => `
                        <tr>
                            <td>${this.escapeHtml(anime.title)}</td>
                            <td><span class="status-badge ${anime.status}">${anime.status === 'watching' ? '📺 Смотрю' : anime.status === 'want' ? '⏳ Хочу' : '✅ Просмотрено'}</span></td>
                            <td>${anime.episodes}</td>
                            <td>
                                ${anime.url ? `<a href="${this.escapeHtml(anime.url)}" target="_blank">🔗</a>` : '-'}
                            </td>
                            <td>
                                <button onclick="animeLibrary.editAnime(${anime.id})">✏️</button>
                                <button onclick="animeLibrary.deleteAnime(${anime.id})">🗑️</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    switchView(event) {
        const view = event.target.dataset.view;
        this.currentView = view;
        
        document.querySelectorAll('.view-btn').forEach(btn => btn.classList.remove('active'));
        event.target.classList.add('active');
        
        this.columnsView.style.display = view === 'columns' ? 'grid' : 'none';
        if (this.gridView) this.gridView.style.display = view === 'grid' ? 'grid' : 'none';
        if (this.listView) this.listView.style.display = view === 'list' ? 'block' : 'none';
        
        if (view === 'grid') this.renderGridView();
        if (view === 'list') this.renderListView();
    }

    updateAchievements() {
        if (!this.achievementsList) return;
        
        const stats = this.calculateStats();
        const achievements = [
            { id: 'first', name: 'Первый шаг', icon: '👣', unlocked: this.animeList.length >= 1 },
            { id: 'novice', name: 'Новичок', icon: '🌱', unlocked: this.animeList.length >= 10 },
            { id: 'otaku', name: 'Отаку', icon: '🎌', unlocked: this.animeList.length >= 25 },
            { id: 'master', name: 'Мастер', icon: '👑', unlocked: this.animeList.length >= 50 },
            { id: 'legend', name: 'Легенда', icon: '🏆', unlocked: this.animeList.length >= 90 }
        ];
        
        this.achievementsList.innerHTML = achievements.map(ach => `
            <div class="achievement-badge ${ach.unlocked ? '' : 'locked'}">
                ${ach.icon}
                <span class="achievement-name">${ach.name}</span>
            </div>
        `).join('');
    }

    calculateLevel() {
        const xp = this.animeList.length * 10 + 
                   this.animeList.filter(a => a.rating).length * 5 +
                   this.animeList.filter(a => a.notes).length * 2;
        const level = Math.floor(Math.sqrt(xp / 100)) + 1;
        const nextLevelXP = Math.pow(level, 2) * 100;
        const progress = Math.min((xp / nextLevelXP) * 100, 100);
        
        return { level, progress };
    }

    showRandomAnime() {
        if (this.animeList.length === 0) {
            alert('Сначала добавь аниме!');
            return;
        }
        
        const random = this.animeList[Math.floor(Math.random() * this.animeList.length)];
        
        this.randomResult.innerHTML = `
            <div class="random-anime-card">
                <h4>${this.escapeHtml(random.title)}</h4>
                <p>${random.episodes} сер.</p>
                ${random.url ? `<a href="${this.escapeHtml(random.url)}" target="_blank">🔗 Смотреть</a>` : ''}
            </div>
        `;
    }

    showNotification(msg) {
        const notif = document.createElement('div');
        notif.textContent = msg;
        notif.style.cssText = `
            position: fixed; top: 20px; right: 20px; background: #ff6b6b; 
            color: white; padding: 10px 20px; border-radius: 50px; 
            z-index: 9999; animation: fadeIn 0.3s;
        `;
        document.body.appendChild(notif);
        setTimeout(() => notif.remove(), 2000);
    }

    escapeHtml(text) {
        if (!text) return '';
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Запуск
const animeLibrary = new UltimateAnimeLibrary();