class UltimateAnimeRegistration {
    constructor() {
        this.form = document.getElementById('registration-form');
        this.modal = document.getElementById('rules-modal');
        this.init();
    }

    init() {
        this.setupYearOptions();
        this.setupDayOptions();
        this.bindEvents();
        this.setupModal();
        this.setupPasswordStrength();
    }

    setupYearOptions() {
        const yearSelect = document.getElementById('birth-year');
        const currentYear = new Date().getFullYear();
        
        for (let year = currentYear; year >= 1900; year--) {
            const option = document.createElement('option');
            option.value = year;
            option.textContent = year;
            yearSelect.appendChild(option);
        }
    }

    setupDayOptions() {
        const daySelect = document.getElementById('birth-day');
        for (let day = 1; day <= 31; day++) {
            const option = document.createElement('option');
            option.value = day;
            option.textContent = day;
            daySelect.appendChild(option);
        }
    }

    setupPasswordStrength() {
        const passwordInput = document.getElementById('password');
        const strengthBar = document.querySelector('.strength-bar');
        const strengthText = document.querySelector('.strength-text');

        passwordInput.addEventListener('input', () => {
            const strength = this.checkPasswordStrength(passwordInput.value);
            strengthBar.style.width = strength.percentage + '%';
            strengthBar.style.background = strength.color;
            strengthText.textContent = strength.text;
        });
    }

    checkPasswordStrength(password) {
        let strength = 0;
        if (password.length >= 6) strength += 20;
        if (password.length >= 8) strength += 20;
        if (/[A-Z]/.test(password)) strength += 20;
        if (/[0-9]/.test(password)) strength += 20;
        if (/[^A-Za-z0-9]/.test(password)) strength += 20;

        if (strength <= 20) return { percentage: 20, color: '#ff6b6b', text: 'Слабый' };
        if (strength <= 40) return { percentage: 40, color: '#feca57', text: 'Средний' };
        if (strength <= 60) return { percentage: 60, color: '#48dbfb', text: 'Хороший' };
        if (strength <= 80) return { percentage: 80, color: '#1dd1a1', text: 'Сильный' };
        return { percentage: 100, color: '#10ac84', text: 'Максимальный' };
    }

    setupModal() {
        const modal = this.modal;
        const btn = document.getElementById('rules-link');
        const span = document.querySelector('.close');

        btn.onclick = (e) => {
            e.preventDefault();
            modal.style.display = 'block';
        };

        span.onclick = () => {
            modal.style.display = 'none';
        };

        window.onclick = (event) => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        };
    }

    bindEvents() {
        this.form.addEventListener('submit', (e) => this.validateForm(e));
        
        document.getElementById('username').addEventListener('input', () => this.validateUsername());
        document.getElementById('email').addEventListener('input', () => this.validateEmail());
        document.getElementById('password').addEventListener('input', () => this.validatePassword());
        document.getElementById('birth-month').addEventListener('change', () => this.updateDays());
        document.getElementById('birth-year').addEventListener('change', () => this.updateDays());
    }

    validateUsername() {
        const username = document.getElementById('username');
        const error = document.getElementById('username-error');
        
        if (username.value.length < 3) {
            error.textContent = 'Минимум 3 символа';
            return false;
        } else if (username.value.length > 20) {
            error.textContent = 'Максимум 20 символов';
            return false;
        } else {
            error.textContent = '';
            return true;
        }
    }

    validateEmail() {
        const email = document.getElementById('email');
        const error = document.getElementById('email-error');
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!regex.test(email.value)) {
            error.textContent = 'Введите корректный email';
            return false;
        } else {
            error.textContent = '';
            return true;
        }
    }

    validatePassword() {
        const password = document.getElementById('password');
        const error = document.getElementById('password-error');
        
        if (password.value.length < 6) {
            error.textContent = 'Минимум 6 символов';
            return false;
        } else {
            error.textContent = '';
            return true;
        }
    }

    updateDays() {
        const month = parseInt(document.getElementById('birth-month').value);
        const year = parseInt(document.getElementById('birth-year').value);
        const daySelect = document.getElementById('birth-day');
        
        if (!month || !year) return;
        
        const daysInMonth = new Date(year, month, 0).getDate();
        const currentValue = daySelect.value;
        
        daySelect.innerHTML = '<option value="">День</option>';
        
        for (let day = 1; day <= daysInMonth; day++) {
            const option = document.createElement('option');
            option.value = day;
            option.textContent = day;
            if (day === parseInt(currentValue)) {
                option.selected = true;
            }
            daySelect.appendChild(option);
        }
    }

    validateForm(e) {
        e.preventDefault();
        
        const isUsernameValid = this.validateUsername();
        const isEmailValid = this.validateEmail();
        const isPasswordValid = this.validatePassword();
        
        const year = document.getElementById('birth-year').value;
        const month = document.getElementById('birth-month').value;
        const day = document.getElementById('birth-day').value;
        const birthError = document.getElementById('birthdate-error');
        
        if (!year || !month || !day) {
            birthError.textContent = 'Укажите дату рождения';
            return;
        } else {
            birthError.textContent = '';
        }
        
        const rules = document.getElementById('rules');
        const rulesError = document.getElementById('rules-error');
        
        if (!rules.checked) {
            rulesError.textContent = 'Примите правила';
            return;
        } else {
            rulesError.textContent = '';
        }
        
        if (isUsernameValid && isEmailValid && isPasswordValid) {
            const userData = {
                username: document.getElementById('username').value,
                email: document.getElementById('email').value,
                favoriteGenre: document.querySelector('input[name="favorite-genre"]:checked')?.value || 'shonen',
                birthDate: `${year}-${month}-${day}`,
                joinDate: new Date().toLocaleDateString(),
                level: 1,
                xp: 0,
                achievements: []
            };
            
            localStorage.setItem('animeUser', JSON.stringify(userData));
            
            alert('🎉 Добро пожаловать в Аниме-Вселенную!');
            window.location.href = 'anime-ultimate.html';
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new UltimateAnimeRegistration();
});