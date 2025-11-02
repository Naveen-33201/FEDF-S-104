<html>
<head>
    <title>sum and product of arrays</title>
        </head>
<body>
    <script>
        function sumAndProduct(arr) {
            let sum = 0;    
            let product = 1;
            for (let i = 0; i < arr.length; i++) {  
                sum += arr[i];
                product *= arr[i];
            }   
            return { sum: sum, product: product };
        }
        const numbers = [1, 2, 3, 4, 5];
        const result = sumAndProduct(numbers);  
        console.log("Sum:", result.sum);
        console.log("Product:", result.product);
    
    </script>
    </body>
</html>