

        let valueDisplay = document.getElementById('valueDisplay');
        let inputedValues = [];
        

        function clearNum() {
            valueDisplay.value = '';
        //     inputedValues = [];
           
        }

        function showNum(num) {
            
                valueDisplay.value += num;
                inputedValues.push(num);
                          
            
            
        }

        function operator(symbol){
                valueDisplay.value += symbol;
                inputedValues.push(symbol);
                
        }

        function answer(){
                valueDisplay.value = eval(valueDisplay.value);
        }

        function deleteByOne(){
                inputedValues.pop()
                valueDisplay.value = inputedValues;
               
                

              
                
        }
