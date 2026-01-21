 const passwordEl = document.getElementById('password');
        const lengthEl = document.getElementById('length');
        const uppercaseEl = document.getElementById('uppercase');
        const lowercaseEl = document.getElementById('lowercase');
        const numbersEl = document.getElementById('numbers');
        const symbolsEl = document.getElementById('symbols');
        const generateBtn = document.getElementById('generateBtn');
        const copyBtn = document.getElementById('copyBtn');

        const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
        const numberChars = '0123456789';
        const symbolChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';

        function generatePassword() {
            const length = parseInt(lengthEl.value);
            const includeUppercase = uppercaseEl.checked;
            const includeLowercase = lowercaseEl.checked;
            const includeNumbers = numbersEl.checked;
            const includeSymbols = symbolsEl.checked;

            let chars = '';
            if (includeUppercase) chars += uppercaseChars;
            if (includeLowercase) chars += lowercaseChars;
            if (includeNumbers) chars += numberChars;
            if (includeSymbols) chars += symbolChars;

            if (chars === '') {
                alert('Please select at least one character type!');
                return;
            }

            let password = '';
            for (let i = 0; i < length; i++) {
                const randomIndex = Math.floor(Math.random() * chars.length);
                password += chars[randomIndex];
            }

            passwordEl.value = password;
        }

        function copyPassword() {
            passwordEl.select();
            document.execCommand('copy');
            
            copyBtn.textContent = 'Copied!';
            setTimeout(() => {
                copyBtn.textContent = 'Copy';
            }, 1500);
        }

        generateBtn.addEventListener('click', generatePassword);
        copyBtn.addEventListener('click', copyPassword);