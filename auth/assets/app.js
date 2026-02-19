var app = new Vue({
    el: "#app",
    data: {
        isInterface: null,
        password: '',
        placeholder_password: 'Введите пароль',
        language_password: '',
        passwordEye: 'assets/eye-off.svg',
        password2: '',
        placeholder_password2: 'Повторите пароль',
        language_password2: '',
        passwordEye2: 'assets/eye-off.svg',
        mail: '',
        language_mail: '',
        placeholder_mail: 'Введите почту',
    },
    methods: {
        execute(c, t) {
            if (c === 'isInterface') {
                if (t === 'close') {
                    document.getElementById(this.isInterface).style.animation = 'hide .5s forwards';
                    setTimeout(() => this.isInterface = null, 500);
                    cef.set_focus(false);
                } else if (t === 'login' || t === 'register') {
					/*  developed by cef studio  */
                    this.isInterface = t;
                    setTimeout(() => document.getElementById(t).style.animation = 'show .5s forwards', 100);
                    cef.set_focus(true);
                }
            }
			/*  developed by cef studio  */
            else if (c === 'password' || c === 'password2' || c === 'mail') {
                this[c] = '';
                this[`placeholder_${c}`] = t;
            } 
            else this[c] = t;
        },
        emitEvent(i) {
            if (i === 'login') {
                if (this.password == '') return;
                cef.emit('authorization:result', this.password);
            } else if (i === 'register') {
                if (this.password == '' && this.password2 == '' && this.mail == '') return;

                const validationPass = /^[A-Za-z0-9]{6,32}$/;
                const validationMail = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
    
                if (!validationPass.test(this.password)) {
                    this.execute('password', 'Неправильный пароль! (от 6 до 32 символов)'), this.execute('password2', 'Повторите пароль');
                    return;
                } else this.execute('placeholder_password', 'Введите пароль'), this.execute('placeholder_password2', 'Повторите пароль');
				/*  developed by cef studio  */
                if (this.password != this.password2) {
                    this.execute('password', 'Пароли не совпадают'), this.execute('password2', 'Пароли не совпадают');
                    return;/*  developed by cef studio  */
                } else this.execute('placeholder_password', 'Введите пароль'), this.execute('placeholder_password2', 'Повторите пароль');
				/*  developed by cef studio  */
                if (!validationMail.test(this.mail)) {
                    this.execute('mail', 'Почта введена неверно!');
                    return;
                } else this.execute('placeholder_mail', 'Введите почту');
				/*  developed by cef studio  */
                cef.emit('registration:result', this.password, this.mail);
            }
        },
        setPasswordVisibility(i) {
            const input = document.getElementById(`${i}`);
            if (i === 'password') {
                if (input.type == 'text') {
                    input.type = 'password';
                    this.passwordEye = 'assets/eye-off.svg';
                }
                else {
                    input.type = 'text';
                    this.passwordEye = 'assets/eye-on.svg';
                }
            }
			/*  developed by cef studio  */
            else if (i === 'password2') {
                if (input.type == 'text') {
                    input.type = 'password';
                    this.passwordEye2 = 'assets/eye-off.svg';
                }
                else {
                    input.type = 'text';
                    this.passwordEye2 = 'assets/eye-on.svg';
                }
            }
        }
    }
});

function updateInputLanguage(passwordInput) {
    const input = document.querySelector(`#${passwordInput}`);
    const rusLower = 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя';
    const rusUpper = rusLower.toUpperCase();
    const enLower = 'abcdefghijklmnopqrstuvwxyz';
    const enUpper = enLower.toUpperCase();
    const rus = rusLower + rusUpper;
    const en = enLower + enUpper;
    /*  developed by cef studio  */
    const getChar = (event) => String.fromCharCode(event.keyCode || event.charCode);
    const sendLang = `language_${passwordInput}`;
/*  developed by cef studio  */
    input.addEventListener('keypress', function (e) {
        const char = getChar(e);
        if (app.passwordInput !== '') {
            if (rus.includes(char)) {
                app[sendLang] = 'RU';
            } else if (en.includes(char)) {
                app[sendLang] = 'EN';
            }
        } else app[sendLang] = '';
    });
}
/*  developed by cef studio  */
/*  developed by cef studio  */
cef.on("browser:execute", (query) => eval(query));
/*  developed by cef studio  */
/*  developed by cef studio  */
/*  developed by cef studio  */










































/*  developed by cef studio  */
/*  developed by cef studio  */
/*  developed by cef studio  */
/*  developed by cef studio  */
/*  developed by cef studio  */
/*  developed by cef studio  */
/*  developed by cef studio  */























/*  developed by cef studio  */
/*  developed by cef studio  */
/*  developed by cef studio  */
/*  developed by cef studio  */
/*  developed by cef studio  */