document.addEventListener('DOMContentLoaded', function() {
        const canvas = document.getElementById('canvasMonstruo');
        // Si no se encuentra el canvas, salir o mostrar un error
        if (!canvas) {
            console.error('No se encontró el elemento <canvas> con ID "miCanvas".');
            return;
        }
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        let mouse = { x: canvas.width / 2, y: canvas.height / 2 };

        let time = 0; // Controlara el movimiento rítmico de las patas

        let velocidad = 0.1; // Velocidad de movimiento de la araña
        let ultimaPosicion = { x: mouse.x, y: mouse.y }; // Última posición conocida del mouse
        

        // Seguir el mouse
        canvas.addEventListener('mousemove', function(e){
            const rect =  canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;

        });



        // Configuración de la araña 🕷️

        const spider = {
            // cuerpo principal (cafalotórax)
            body: {
                x: mouse.x,
                y: mouse.y,
                size: 60, // radio del cuerpo
                legs: [], // patas
                eyes: [] // ojos

            },


            // Abdomen parte trasera
            abdomen: {
                x: mouse.x,
                y: mouse.y + 80, // Posición Y del abdomen
                width: 170,      // Ancho del abdomen
                height: 160      // Alto del abdomen
            }



        }

    

        


        function drawSpiderBody() {
            
            // Dibujar cuerpo de la araña circulo
            ctx.save();

            // Dibujar el cuerpo principal
            ctx.beginPath();
            ctx.ellipse(
                0, // Posición X centro horizontal
                0, // Posición Y centro vertical
                spider.body.size, // Radio Horizontal
                spider.body.size * 1.0, // Radio Vertical
                0,
                0,
                Math.PI *2
            );
            ctx.fillStyle = '#1a1919ff';
            ctx.fill();
            ctx.restore();

        }



    
        
        function drawSpiderAbdomen() {
            ctx.save();
            const offsetY = spider.body.size * 1.2; // Desplazamiento vertical desde el cuerpo al abdomen
            // Dibujar abdomen de la araña óvalo
            ctx.beginPath();
            ctx.ellipse(
                0,
                offsetY, // Posición Y del abdomen
                spider.abdomen.width / 2,
                spider.abdomen.height / 2,
                0,
                0,
                Math.PI * 2);
            ctx.fillStyle = '#000000ff';
            ctx.fill();
            ctx.restore();
        }

        



        function drawSpiderEyes() {
            const angulo = Math.atan2(mouse.y - spider.body.y, mouse.x - spider.body.x);
            
            
            
            ctx.save();
            const eyesPositions = [
                {x: -7, y: -48, size: 7}, // Ojo izquierdo superior
                {x: 8, y: -48, size: 7}, // Ojo derecho superior
                {x: -17, y: -44, size: 4}, // Ojo medio izquierdo
                {x: 17, y: -44, size: 4}, // Ojo medio derecho
                {x: -22, y: -40, size: 3}, // Ojo inferior izquierdo
                {x: 22, y: -40, size: 3}, // Ojo inferior derecho
                
            ];

            const eyesInnerPositions = [
                {x: -7, y: -54, size: 4},
                {x: 8, y: -54, size: 4},
                {x: -17, y: -44, size: 3},
                {x: 17, y: -44, size: 3},
                {x: -22, y: -40, size: 2}, 
                {x: 22, y: -40, size: 2}
            ];


            // Dibujar cada ojos
            eyesPositions.forEach(eye => { // Iterar sobre cada posición de ojo
                ctx.beginPath(); // Comenzar un nuevo camino para cada ojo
                ctx.arc(eye.x, eye.y, eye.size, 0, Math.PI * 2); // Dibujar el ojo
                ctx.fillStyle = '#a3a3a3ff'; // Color rojo para los ojos
                ctx.fill(); // Rellenar el ojo con el color especificado
                ctx.closePath(); // Cerrar el camino del ojo
            });

            eyesInnerPositions.forEach(eyes => {
                ctx.beginPath(); // Comenzar un nuevo camino para cada ojo
                ctx.arc(eyes.x, eyes.y, eyes.size, 0, Math.PI *2);
                ctx.fillStyle = '#000000ff';
                ctx.fill();
                ctx.closePath();
            });

            ctx.restore();

        }








        function drawSpiderLegs() {
            // Dibujar lineas para las patas
            const numberOfLegs = 8; // 8 patas
            const segment = 6; // longitud de cada segmento de la pata
            const legLenght = spider.body.size * 2.7; // 2.5 veces el tamaño del cuerpo

            const anguloCuerpo = Math.atan2(mouse.y - spider.body.y, mouse.x - spider.body.x);
            ctx.save();
            
            
        
        

            
            // Agregar configuración de las patas al cuerpo
            

            ctx.strokeStyle = '#169aecff'; // Color de las patas
            ctx.lineWidth = 7; // Grosor de las patas
            ctx.lineCap = 'round'; // Extremos redondeados
            

            // Calcular ángulos de las patas (distribuidadas alrededor del cuerpo)
            for (let legIndex = 0; legIndex < numberOfLegs; legIndex++) {
                
                let anguloLocal;
                let isBackLeg = false; // Variable para identificar si es una pata trasera
                if (legIndex < 4) {
                    // Definimos angulos manualmente para patas izquierdas
                    const angulosDerecho = [
                        Math.PI * 1.2,  // Pata 2 izquierda
                        Math.PI * 0.2,  // Pata 4 lado derecho
                        Math.PI * 1.6,  // Pata 1 lado derecho
                        Math.PI * 2.0   // Pata 3 lado derecho
                    ];

                    anguloLocal = angulosDerecho[legIndex];
                    if (legIndex === 1) isBackLeg = true; // Marcar como pata trasera
                    
                }   else {
                    const angulosIzquierdo = [
                        Math.PI * 1.4,   // Pata 1 lado izquierdo
                        Math.PI * 1.8,   // Pata 2 del lado derecho
                        Math.PI * 0.99,  // Pata 3 del lado izquierdo
                        Math.PI * 0.79   // Pata 4 del lado izquierdo
                        
                    ];
                    
                    anguloLocal = angulosIzquierdo[legIndex - 4];
                    if (legIndex === 3 || legIndex === 7) { 
                        isBackLeg = true; // Marcar como pata trasera
                    }
                }

                const anguloFinal = anguloLocal;

                drawLeg(anguloFinal, segment, legLenght, isBackLeg, legIndex);
            
            }

        }




       


        function drawLeg(anguloPata, segment, legLenght, isBackLeg = false, legIndex = 0) {
            const longitudSegmento = legLenght / segment;

            ctx.beginPath();
            ctx.lineWidth = 7;
            ctx.strokeStyle = "#000";

            // Calcular el punto de inicio de la pata en el borde del cefalotorax
            const startX = Math.cos(anguloPata) * spider.body.size;
            const startY = Math.sin(anguloPata) * spider.body.size;
            
            ctx.moveTo(startX, startY);

            let currentX = startX;
            let currentY = startY;  



            const esDerecha = Math.cos(anguloPata) > 0; // Determinar si la pata es derecha o izquierda

            

            // Dibujar cada segmento de la pata

            for (let segmento = 1; segmento <= segment; segmento++) {
                // Calcular curvatura más marcada en las articulaciones
                const progreso = segmento / segment;

                // Movimiento de las patas basado en el tiempo y en el indice de la pata
                const balancearse = Math.sin(time * (velocidad * 0.3) + legIndex * Math.PI /4) * 0.5; // Movimiento rítmico

                // Curvatura suave con articulaciones marcadas

                let curvatura;


                if (isBackLeg) { // Asignar curvatura diferente para patas traseras
                    if (esDerecha) {
                        curvatura = Math.sin(segmento * 1.0) * -0.5; // ➖ Curva hacia dentro
                    } else {
                        curvatura = Math.sin(segmento * 1.0) * 0.5; // ➕ Curva hacia fuera
                    }
                }

                

                else { // asignar curvatura para patas delanteras
                    if (esDerecha) {
                        curvatura = Math.sin(segmento * 1.0) * 0.5; // ➕ Curva hacia fuera
                    
                    } else {
                        curvatura = Math.sin(segmento * 1.0) * -0.5; // ➖ Curva hacia dentro
                    } 
                }

                const anguloCurvado = anguloPata + curvatura + balancearse;


                // Calcular el siguiente punto CONTINUANDO desde el segmento anterior
                const nextX = currentX + Math.cos(anguloCurvado) * longitudSegmento; // Calcular el inicio del segmento
                const nextY = currentY + Math.sin(anguloCurvado) * longitudSegmento; // Calcular el inicio del segmento

                ctx.lineTo(nextX, nextY)

                // Actualizar la posición actual para el siguiente segmento
                currentX = nextX;
                currentY = nextY;
            } 

            ctx.stroke();
        }



        





        function lerp(a, b, t) { // Función de interpolación lineal
            return a + (b - a) * t; // Devuelve un valor entre a y b basado en t (0 a 1)
        }


        
        function update() {

            // Define la distancia que quieres mantener entre el mouse y la araña
            const followDistance = 90; // Puedes ajustar este valor

            // Calcula el ángulo desde la araña hacia el mouse
            const angle = Math.atan2(mouse.y - spider.body.y, mouse.x - spider.body.x);

            // Calcula el punto objetivo, que está a `followDistance` píxeles del mouse
            const targetX = mouse.x - Math.cos(angle) * followDistance;
            const targetY = mouse.y - Math.sin(angle) * followDistance;

            // Ahora, la araña sigue al 'target' en lugar de al 'mouse' directamente
            spider.body.x = lerp(spider.body.x, targetX, 0.15);
            spider.body.y = lerp(spider.body.y, targetY, 0.15);

            // 1. Calcular dirección hacia el mouse
            const anguloMouse = Math.atan2(mouse.y - spider.body.y, mouse.x - spider.body.x);

            
            

            
            const distanciaSeparación = 300; 
            const objetivoAbdomen = {
                x: spider.body.x - Math.cos(anguloMouse) * distanciaSeparación,
                y: spider.body.y - Math.sin(anguloMouse) * distanciaSeparación
            }

            // Actualiza la posición del abdomen con interpolación lineal
            spider.abdomen.x = lerp(spider.abdomen.x, objetivoAbdomen.x, 0.1);
            spider.abdomen.y = lerp(spider.abdomen.y, objetivoAbdomen.y, 0.1);

            // Calcular la distancia entre la posición actual del mouse y la última posición conocida
            const dx = mouse.x - ultimaPosicion.x;
            const dy = mouse.y - ultimaPosicion.y;
            const distancia = Math.sqrt(dx * dx + dy * dy);

            // La velocidad se suavisa un poco para no ser brusca
            velocidad = lerp(velocidad, distancia, 0.1);

            // Actualizar la posicion anterior del mouse
            ultimaPosicion.x = mouse.x;
            ultimaPosicion.y = mouse.y;




        
            
            

        


            
        }

    

    


        


    



    



        const video = document.querySelector('.fondo');
        let videoReady = false;

        video.addEventListener("loadeddata", () => {
            videoReady = true;
        });

        

        function draw(){
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Reset total del contexto (crítico)
            ctx.setTransform(1, 0, 0, 1, 0, 0);

            if (videoReady) {
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            }
            
            // Guardamos el estado original del canvas
            ctx.save();

            // Movemos el origen al centro del cuerpo de la araña
            ctx.translate(spider.body.x, spider.body.y);

            // Calculamos el ángulo entre la araña y el mouse para la rotación
            const angulo = Math.atan2(mouse.y - spider.body.y, mouse.x - spider.body.x);

            // 1. DIBUJAMOS LAS PATAS ANTES DE ROTAR EL CUERPO
            // La función `drawSpiderLegs` ya se encarga de la orientación de las patas,
            // por lo que se dibujan en el contexto transladado pero no rotado.
            
            
            // 2. AHORA ROTAMOS EL CONTEXTO SOLO PARA EL CUERPO Y LOS OJOS
            ctx.save(); // Guardamos el estado transladado para poder restaurarlo
            ctx.rotate(angulo + Math.PI / 2);

            // Dibujamos las partes que sí deben rotar
            drawSpiderLegs();
            drawSpiderBody();
            drawSpiderAbdomen();
            drawSpiderEyes();
            
            ctx.restore(); // Restauramos para eliminar la rotación del cuerpo

            // Restauramos el estado original del canvas (eliminando la translación)
            ctx.restore();
        }

        console.log(typeof lerp, typeof spider, spider && spider.body, typeof update);

        function loop() {
            time += 0.05; // Incrementar el tiempo para animación
            update();
            draw();
            requestAnimationFrame(loop);
        }

        // Redimensionar canvas al cambiar tamaño de ventana
        window.addEventListener('resize', function(){
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });

        
        loop();

});
