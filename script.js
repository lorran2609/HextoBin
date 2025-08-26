const conversionType = document.getElementById('conversionType');
        const inputLabel = document.getElementById('inputLabel');
        const inputValue = document.getElementById('inputValue');
        const convertBtn = document.getElementById('convertBtn');
        const resultContent = document.getElementById('resultContent');
        const errorMessage = document.getElementById('errorMessage');

        conversionType.addEventListener('change', function() {
            if (this.value === 'hexToBin') {
                inputLabel.textContent = 'Valor Hexadecimal';
                inputValue.placeholder = 'Ex: A1 ou 0xA1';
            } else {
                inputLabel.textContent = 'Valor Binário';
                inputValue.placeholder = 'Ex: 1010 ou 10100001';
            }
            clearResults();
        });

        function hexToBin(hexString) {
            hexString = hexString.replace(/^0x/, '');
            
            if (!/^[0-9A-Fa-f]+$/.test(hexString)) {
                throw new Error('String hexadecimal inválida');
            }
            
            let binaryString = '';
            
            for (let i = 0; i < hexString.length; i++) {
                const hexDigit = hexString[i];
                const binDigit = parseInt(hexDigit, 16).toString(2).padStart(4, '0');
                binaryString += binDigit;
            }
            
            return binaryString;
        }

        function binToHex(binaryString) {
            binaryString = binaryString.replace(/\s/g, '');
            
            if (!/^[01]+$/.test(binaryString)) {
                throw new Error('String binária inválida');
            }
            
            const padding = (4 - (binaryString.length % 4)) % 4;
            const paddedBinary = '0'.repeat(padding) + binaryString;
            
            let hexString = '';
            for (let i = 0; i < paddedBinary.length; i += 4) {
                const binGroup = paddedBinary.substr(i, 4);
                const hexDigit = parseInt(binGroup, 2).toString(16).toUpperCase();
                hexString += hexDigit;
            }
            
            return hexString;
        }

        function clearResults() {
            resultContent.textContent = '-';
            errorMessage.textContent = '';
        }
        convertBtn.addEventListener('click', function() {
            try {
                const input = inputValue.value.trim();
                
                if (!input) {
                    throw new Error('Por favor, insira um valor para converter');
                }
                
                let result;
                
                if (conversionType.value === 'hexToBin') {
                    result = hexToBin(input);
                } else {
                    result = binToHex(input);
                }
                
                resultContent.textContent = result;
                errorMessage.textContent = '';
            } catch (error) {
                errorMessage.textContent = 'Erro: ' + error.message;
                resultContent.textContent = '-';
            }
        });

        inputValue.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                convertBtn.click();
            }
        });