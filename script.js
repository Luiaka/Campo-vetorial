 var cols = 20; 
        var rows = 14;  




        var canvas = document.getElementById('myCanvas');
        var spacingX = canvas.widht / (cols + 1);
        var spacingY = canvas.height / (rows + 1);





        for(var i =  1; i <= cols; i++){
            for(var j = 1; j <= rows; j++){
                var x = i * spacingX;
                var y = j * spacingY;

                var ponto = new Path.Circle({
                    center: [x, y],
                    radius: 10,
                    fillColor: 'white'




                });



            }
            

        }