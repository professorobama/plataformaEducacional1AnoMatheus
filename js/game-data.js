window.GAME_DATA = {
  "appName": "EducaPlay Kids",
  "version": "3.0.0-250-questoes",
  "subjects": [
    {
      "id": "matematica",
      "title": "Matemática",
      "shortTitle": "Matemática Divertida",
      "icon": "🔢",
      "color": "#7c4dff",
      "description": "Números, somas, subtrações, formas, padrões e desafios.",
      "available": true,
      "phases": [
        {
          "title": "Jardim dos Números",
          "icon": "🌼",
          "description": "Contagem de objetos e reconhecimento dos números.",
          "questions": [
            {
              "question": "Quantas maçãs aparecem na tela?",
              "visual": "🍎 🍎 🍎",
              "options": [
                2,
                3,
                4,
                5
              ],
              "answer": 3,
              "explanation": "Contando uma por uma: 1, 2, 3. São 3 maçãs.",
              "skill": "Contagem"
            },
            {
              "question": "Quantas estrelas aparecem?",
              "visual": "⭐ ⭐ ⭐ ⭐ ⭐",
              "options": [
                4,
                5,
                6,
                7
              ],
              "answer": 5,
              "explanation": "São 5 estrelas brilhando.",
              "skill": "Contagem"
            },
            {
              "question": "Quantos quadradinhos azuis existem?",
              "visual": "🟦 🟦 🟦 🟦",
              "options": [
                3,
                4,
                5,
                6
              ],
              "answer": 4,
              "explanation": "Contando os quadradinhos: 1, 2, 3, 4.",
              "skill": "Contagem"
            },
            {
              "question": "O número zero representa o quê?",
              "visual": "0",
              "options": [
                "Nenhum",
                "Dois",
                "Cinco",
                "Dez"
              ],
              "answer": "Nenhum",
              "explanation": "O zero representa nenhum objeto naquele grupo.",
              "skill": "Reconhecimento numérico"
            },
            {
              "question": "Qual número representa esta quantidade?",
              "visual": "🐠 🐠 🐠 🐠 🐠 🐠",
              "options": [
                4,
                5,
                6,
                7
              ],
              "answer": 6,
              "explanation": "Há 6 peixinhos. O número que representa essa quantidade é 6.",
              "skill": "Contagem"
            }
          ]
        },
        {
          "title": "Trilha da Sequência",
          "icon": "🛤️",
          "description": "Ordem crescente, antecessor e sucessor.",
          "questions": [
            {
              "question": "Qual número vem depois do 6?",
              "visual": "1 2 3 4 5 6 ❓",
              "options": [
                5,
                6,
                7,
                8
              ],
              "answer": 7,
              "explanation": "Depois do 6 vem o 7.",
              "skill": "Sequência numérica"
            },
            {
              "question": "Qual número vem antes do 4?",
              "visual": "1 2 3 4",
              "options": [
                2,
                3,
                4,
                5
              ],
              "answer": 3,
              "explanation": "Antes do 4 vem o 3.",
              "skill": "Antecessor"
            },
            {
              "question": "Complete a sequência: 1, 2, 3, __",
              "visual": "1 ➜ 2 ➜ 3 ➜ ❓",
              "options": [
                2,
                3,
                4,
                5
              ],
              "answer": 4,
              "explanation": "A sequência conta de 1 em 1. Depois do 3 vem o 4.",
              "skill": "Sequência numérica"
            },
            {
              "question": "Qual número está faltando: 5, 6, __, 8?",
              "visual": "5 ➜ 6 ➜ ❓ ➜ 8",
              "options": [
                6,
                7,
                8,
                9
              ],
              "answer": 7,
              "explanation": "Entre 6 e 8 fica o número 7.",
              "skill": "Sequência numérica"
            },
            {
              "question": "Complete: 8, 9, __",
              "visual": "8 ➜ 9 ➜ ❓",
              "options": [
                7,
                8,
                9,
                10
              ],
              "answer": 10,
              "explanation": "Depois do 9 vem o 10.",
              "skill": "Sucessor"
            }
          ]
        },
        {
          "title": "Lago do Maior e Menor",
          "icon": "🦆",
          "description": "Comparação de quantidades e números.",
          "questions": [
            {
              "question": "Qual número é maior?",
              "visual": "8  ou  5",
              "options": [
                3,
                5,
                8,
                1
              ],
              "answer": 8,
              "explanation": "O 8 é maior porque vem depois do 5 na contagem.",
              "skill": "Comparação"
            },
            {
              "question": "Qual número é menor?",
              "visual": "2  ou  9",
              "options": [
                2,
                6,
                8,
                9
              ],
              "answer": 2,
              "explanation": "O 2 é menor porque aparece antes do 9.",
              "skill": "Comparação"
            },
            {
              "question": "Qual grupo tem mais elementos?",
              "visual": "🍓🍓🍓  ou  🍓🍓🍓🍓🍓",
              "options": [
                "Grupo com 3",
                "Grupo com 5",
                "São iguais",
                "Nenhum"
              ],
              "answer": "Grupo com 5",
              "explanation": "5 morangos é mais que 3 morangos.",
              "skill": "Comparação de quantidades"
            },
            {
              "question": "Qual grupo tem menos elementos?",
              "visual": "🚗🚗  ou  🚗🚗🚗🚗",
              "options": [
                "Grupo com 2",
                "Grupo com 4",
                "São iguais",
                "Nenhum"
              ],
              "answer": "Grupo com 2",
              "explanation": "2 carrinhos é menos que 4 carrinhos.",
              "skill": "Comparação de quantidades"
            },
            {
              "question": "Qual símbolo combina com 7 e 4?",
              "visual": "7 __ 4",
              "options": [
                "<",
                ">",
                "=",
                "+"
              ],
              "answer": ">",
              "explanation": "7 é maior que 4, então usamos o símbolo maior que: >.",
              "skill": "Símbolos de comparação"
            }
          ]
        },
        {
          "title": "Montanha da Soma",
          "icon": "⛰️",
          "description": "Adições simples com números pequenos.",
          "questions": [
            {
              "question": "Quanto é 2 + 1?",
              "visual": "🍌 🍌  +  🍌",
              "options": [
                2,
                3,
                4,
                5
              ],
              "answer": 3,
              "explanation": "Duas bananas mais uma banana formam 3 bananas.",
              "skill": "Adição"
            },
            {
              "question": "Quanto é 4 + 2?",
              "visual": "4 + 2",
              "options": [
                5,
                6,
                7,
                8
              ],
              "answer": 6,
              "explanation": "Comece no 4 e conte mais 2: 5, 6.",
              "skill": "Adição"
            },
            {
              "question": "Quanto é 5 + 3?",
              "visual": "5 + 3",
              "options": [
                7,
                8,
                9,
                10
              ],
              "answer": 8,
              "explanation": "5 mais 3 é igual a 8.",
              "skill": "Adição"
            },
            {
              "question": "Quanto é 1 + 6?",
              "visual": "1 + 6",
              "options": [
                6,
                7,
                8,
                9
              ],
              "answer": 7,
              "explanation": "1 mais 6 forma 7.",
              "skill": "Adição"
            },
            {
              "question": "Quanto é 3 + 3?",
              "visual": "3 + 3",
              "options": [
                5,
                6,
                7,
                8
              ],
              "answer": 6,
              "explanation": "3 mais 3 é igual a 6.",
              "skill": "Adição"
            }
          ]
        },
        {
          "title": "Ponte da Soma",
          "icon": "🌉",
          "description": "Problemas de soma no cotidiano.",
          "questions": [
            {
              "question": "Lia tinha 2 lápis e ganhou 4. Quantos lápis ela tem agora?",
              "visual": "✏️✏️ + ✏️✏️✏️✏️",
              "options": [
                4,
                5,
                6,
                7
              ],
              "answer": 6,
              "explanation": "2 lápis mais 4 lápis formam 6 lápis.",
              "skill": "Situação-problema de adição"
            },
            {
              "question": "Quanto é 7 + 2?",
              "visual": "7 + 2",
              "options": [
                8,
                9,
                10,
                11
              ],
              "answer": 9,
              "explanation": "Depois do 7, conte 8 e 9. Resultado: 9.",
              "skill": "Adição"
            },
            {
              "question": "Quanto é 8 + 1?",
              "visual": "8 + 1",
              "options": [
                8,
                9,
                10,
                11
              ],
              "answer": 9,
              "explanation": "Somar 1 é ir para o próximo número. Depois do 8 vem o 9.",
              "skill": "Adição com 1"
            },
            {
              "question": "Quanto é 6 + 4?",
              "visual": "6 + 4",
              "options": [
                8,
                9,
                10,
                11
              ],
              "answer": 10,
              "explanation": "6 mais 4 completa 10.",
              "skill": "Adição"
            },
            {
              "question": "Complete: 5 + __ = 8",
              "visual": "5 + ❓ = 8",
              "options": [
                1,
                2,
                3,
                4
              ],
              "answer": 3,
              "explanation": "Do 5 até o 8 contamos 6, 7, 8. Foram 3 passos.",
              "skill": "Termo desconhecido"
            }
          ]
        },
        {
          "title": "Caverna da Subtração",
          "icon": "💎",
          "description": "Retirar e descobrir quanto sobrou.",
          "questions": [
            {
              "question": "Quanto é 5 - 2?",
              "visual": "5 - 2",
              "options": [
                2,
                3,
                4,
                5
              ],
              "answer": 3,
              "explanation": "Se tiramos 2 de 5, sobram 3.",
              "skill": "Subtração"
            },
            {
              "question": "Quanto é 9 - 1?",
              "visual": "9 - 1",
              "options": [
                7,
                8,
                9,
                10
              ],
              "answer": 8,
              "explanation": "Tirar 1 é voltar um número. Antes do 9 vem o 8.",
              "skill": "Subtração com 1"
            },
            {
              "question": "Quanto é 6 - 3?",
              "visual": "6 - 3",
              "options": [
                2,
                3,
                4,
                5
              ],
              "answer": 3,
              "explanation": "6 menos 3 é igual a 3.",
              "skill": "Subtração"
            },
            {
              "question": "Ana tinha 7 balas e comeu 2. Quantas sobraram?",
              "visual": "🍬🍬🍬🍬🍬🍬🍬 - 🍬🍬",
              "options": [
                4,
                5,
                6,
                7
              ],
              "answer": 5,
              "explanation": "7 balas menos 2 balas deixam 5 balas.",
              "skill": "Situação-problema de subtração"
            },
            {
              "question": "Quanto é 10 - 4?",
              "visual": "10 - 4",
              "options": [
                4,
                5,
                6,
                7
              ],
              "answer": 6,
              "explanation": "10 menos 4 é igual a 6.",
              "skill": "Subtração"
            }
          ]
        },
        {
          "title": "Túnel do Retirar",
          "icon": "🚇",
          "description": "Mais desafios de subtração.",
          "questions": [
            {
              "question": "Quanto é 8 - 5?",
              "visual": "8 - 5",
              "options": [
                2,
                3,
                4,
                5
              ],
              "answer": 3,
              "explanation": "Se tiramos 5 de 8, sobram 3.",
              "skill": "Subtração"
            },
            {
              "question": "Quanto é 4 - 4?",
              "visual": "4 - 4",
              "options": [
                0,
                1,
                2,
                4
              ],
              "answer": 0,
              "explanation": "Quando tiramos todos os 4, não sobra nenhum. Sobra 0.",
              "skill": "Subtração até zero"
            },
            {
              "question": "Pedro tinha 6 carrinhos e deu 1 para um amigo. Quantos ficaram?",
              "visual": "🚗🚗🚗🚗🚗🚗 - 🚗",
              "options": [
                4,
                5,
                6,
                7
              ],
              "answer": 5,
              "explanation": "6 carrinhos menos 1 carrinho ficam 5 carrinhos.",
              "skill": "Situação-problema de subtração"
            },
            {
              "question": "Complete: 7 - __ = 5",
              "visual": "7 - ❓ = 5",
              "options": [
                1,
                2,
                3,
                4
              ],
              "answer": 2,
              "explanation": "Para sair de 7 e chegar em 5, tiramos 2.",
              "skill": "Termo desconhecido"
            },
            {
              "question": "Quanto é 3 - 1?",
              "visual": "3 - 1",
              "options": [
                1,
                2,
                3,
                4
              ],
              "answer": 2,
              "explanation": "3 menos 1 é igual a 2.",
              "skill": "Subtração"
            }
          ]
        },
        {
          "title": "Ilha das Formas",
          "icon": "🏝️",
          "description": "Formas geométricas e características.",
          "questions": [
            {
              "question": "Qual forma tem 3 lados?",
              "visual": "🔺 ◼️ ⚪ ⭐",
              "options": [
                "Triângulo",
                "Quadrado",
                "Círculo",
                "Estrela"
              ],
              "answer": "Triângulo",
              "explanation": "O triângulo tem 3 lados.",
              "skill": "Formas geométricas"
            },
            {
              "question": "Qual forma não tem cantos?",
              "visual": "⚪ ◼️ 🔺",
              "options": [
                "Círculo",
                "Quadrado",
                "Triângulo",
                "Retângulo"
              ],
              "answer": "Círculo",
              "explanation": "O círculo é redondinho e não tem cantos.",
              "skill": "Formas geométricas"
            },
            {
              "question": "Quantos lados tem um quadrado?",
              "visual": "◼️",
              "options": [
                3,
                4,
                5,
                6
              ],
              "answer": 4,
              "explanation": "O quadrado tem 4 lados iguais.",
              "skill": "Formas geométricas"
            },
            {
              "question": "Qual forma parece uma bola?",
              "visual": "⚪",
              "options": [
                "Círculo",
                "Quadrado",
                "Triângulo",
                "Retângulo"
              ],
              "answer": "Círculo",
              "explanation": "A forma plana que lembra uma bola desenhada é o círculo.",
              "skill": "Formas geométricas"
            },
            {
              "question": "Qual forma costuma parecer uma porta?",
              "visual": "🚪",
              "options": [
                "Retângulo",
                "Triângulo",
                "Círculo",
                "Estrela"
              ],
              "answer": "Retângulo",
              "explanation": "A porta geralmente tem formato parecido com um retângulo.",
              "skill": "Formas no cotidiano"
            }
          ]
        },
        {
          "title": "Bosque dos Padrões",
          "icon": "🌳",
          "description": "Padrões, dobro, metade, par e ímpar.",
          "questions": [
            {
              "question": "Complete o padrão: 🔴 🔵 🔴 🔵 __",
              "visual": "🔴 🔵 🔴 🔵 ❓",
              "options": [
                "🔴",
                "🔵",
                "🟢",
                "🟡"
              ],
              "answer": "🔴",
              "explanation": "O padrão alterna vermelho, azul, vermelho, azul. Depois vem vermelho.",
              "skill": "Padrões"
            },
            {
              "question": "Complete o padrão: ⭐ ⭐ 🌙 ⭐ ⭐ __",
              "visual": "⭐ ⭐ 🌙 ⭐ ⭐ ❓",
              "options": [
                "⭐",
                "🌙",
                "☀️",
                "⚪"
              ],
              "answer": "🌙",
              "explanation": "O padrão é duas estrelas e uma lua. Depois de duas estrelas vem uma lua.",
              "skill": "Padrões"
            },
            {
              "question": "Qual é o dobro de 3?",
              "visual": "3 + 3",
              "options": [
                4,
                5,
                6,
                7
              ],
              "answer": 6,
              "explanation": "Dobro é somar o número com ele mesmo. 3 + 3 = 6.",
              "skill": "Dobro"
            },
            {
              "question": "Qual é a metade de 8?",
              "visual": "8 dividido em 2 grupos iguais",
              "options": [
                2,
                3,
                4,
                5
              ],
              "answer": 4,
              "explanation": "Se dividimos 8 em duas partes iguais, cada parte fica com 4.",
              "skill": "Metade"
            },
            {
              "question": "Qual número é par?",
              "visual": "2, 3, 5, 7",
              "options": [
                2,
                3,
                5,
                7
              ],
              "answer": 2,
              "explanation": "O 2 é par porque pode ser dividido em dois grupos iguais.",
              "skill": "Par e ímpar"
            }
          ]
        },
        {
          "title": "Castelo dos Desafios",
          "icon": "🏰",
          "description": "Probleminhas mistos para virar mestre da matemática.",
          "questions": [
            {
              "question": "Bia tem 3 bonecas e ganha mais 2. Com quantas bonecas ela fica?",
              "visual": "🧸🧸🧸 + 🧸🧸",
              "options": [
                4,
                5,
                6,
                7
              ],
              "answer": 5,
              "explanation": "3 bonecas mais 2 bonecas formam 5 bonecas.",
              "skill": "Situação-problema"
            },
            {
              "question": "Há 10 passarinhos. 3 voaram. Quantos ficaram?",
              "visual": "🐦🐦🐦🐦🐦🐦🐦🐦🐦🐦 - 🐦🐦🐦",
              "options": [
                6,
                7,
                8,
                9
              ],
              "answer": 7,
              "explanation": "10 menos 3 é igual a 7.",
              "skill": "Situação-problema"
            },
            {
              "question": "Qual resultado é maior?",
              "visual": "2 + 2  ou  3 + 3",
              "options": [
                "2 + 2",
                "3 + 3",
                "São iguais",
                "Nenhum"
              ],
              "answer": "3 + 3",
              "explanation": "2 + 2 = 4 e 3 + 3 = 6. Então 3 + 3 é maior.",
              "skill": "Comparação de resultados"
            },
            {
              "question": "Qual número completa a sequência: 2, 4, 6, __?",
              "visual": "2 ➜ 4 ➜ 6 ➜ ❓",
              "options": [
                7,
                8,
                9,
                10
              ],
              "answer": 8,
              "explanation": "A sequência aumenta de 2 em 2. Depois do 6 vem o 8.",
              "skill": "Sequência de 2 em 2"
            },
            {
              "question": "Qual é o resultado de 5 + 5 - 2?",
              "visual": "5 + 5 - 2",
              "options": [
                6,
                7,
                8,
                9
              ],
              "answer": 8,
              "explanation": "5 + 5 = 10. Depois 10 - 2 = 8.",
              "skill": "Operações mistas"
            }
          ]
        }
      ]
    },
    {
      "id": "portugues",
      "title": "Língua Portuguesa",
      "shortTitle": "Português Kids",
      "icon": "📚",
      "color": "#ef5350",
      "description": "Letras, sílabas, palavras, leitura, escrita e interpretação.",
      "available": true,
      "phases": [
        {
          "title": "Vila das Vogais",
          "icon": "🔤",
          "description": "Reconhecimento das vogais e seus sons.",
          "questions": [
            {
              "question": "Qual letra é uma vogal?",
              "visual": "A B C D",
              "options": [
                "A",
                "B",
                "C",
                "D"
              ],
              "answer": "A",
              "explanation": "A é uma vogal. As vogais são A, E, I, O e U.",
              "skill": "Vogais"
            },
            {
              "question": "Qual vogal falta: A, E, I, O, __?",
              "visual": "A E I O ❓",
              "options": [
                "B",
                "U",
                "M",
                "S"
              ],
              "answer": "U",
              "explanation": "A sequência das vogais termina com U.",
              "skill": "Vogais"
            },
            {
              "question": "Qual palavra começa com a vogal A?",
              "visual": "🐝 🍍 🐕",
              "options": [
                "Abacaxi",
                "Bola",
                "Dado",
                "Casa"
              ],
              "answer": "Abacaxi",
              "explanation": "Abacaxi começa com A.",
              "skill": "Som inicial"
            },
            {
              "question": "Qual palavra começa com E?",
              "visual": "🐘",
              "options": [
                "Elefante",
                "Macaco",
                "Pato",
                "Sapo"
              ],
              "answer": "Elefante",
              "explanation": "Elefante começa com a letra E.",
              "skill": "Som inicial"
            },
            {
              "question": "Qual dessas letras NÃO é vogal?",
              "visual": "A E M O",
              "options": [
                "A",
                "E",
                "M",
                "O"
              ],
              "answer": "M",
              "explanation": "M é consoante. A, E e O são vogais.",
              "skill": "Vogais e consoantes"
            }
          ]
        },
        {
          "title": "Bosque das Letras",
          "icon": "🌳",
          "description": "Identificação de letras iniciais.",
          "questions": [
            {
              "question": "Qual letra inicia a palavra BOLA?",
              "visual": "BOLA",
              "options": [
                "B",
                "O",
                "L",
                "A"
              ],
              "answer": "B",
              "explanation": "BOLA começa com B.",
              "skill": "Letra inicial"
            },
            {
              "question": "Qual letra inicia a palavra CASA?",
              "visual": "CASA",
              "options": [
                "A",
                "S",
                "C",
                "M"
              ],
              "answer": "C",
              "explanation": "CASA começa com C.",
              "skill": "Letra inicial"
            },
            {
              "question": "Qual letra inicia a palavra DADO?",
              "visual": "DADO",
              "options": [
                "D",
                "A",
                "O",
                "B"
              ],
              "answer": "D",
              "explanation": "DADO começa com D.",
              "skill": "Letra inicial"
            },
            {
              "question": "Qual letra inicia a palavra SAPO?",
              "visual": "SAPO",
              "options": [
                "P",
                "S",
                "A",
                "O"
              ],
              "answer": "S",
              "explanation": "SAPO começa com S.",
              "skill": "Letra inicial"
            },
            {
              "question": "Qual palavra começa com M?",
              "visual": "M",
              "options": [
                "Mesa",
                "Casa",
                "Pato",
                "Dado"
              ],
              "answer": "Mesa",
              "explanation": "Mesa começa com M.",
              "skill": "Letra inicial"
            }
          ]
        },
        {
          "title": "Praça das Sílabas",
          "icon": "🏘️",
          "description": "Separação e contagem de sílabas simples.",
          "questions": [
            {
              "question": "Quantas sílabas tem a palavra BOLA?",
              "visual": "BO-LA",
              "options": [
                1,
                2,
                3,
                4
              ],
              "answer": 2,
              "explanation": "BOLA pode ser falada em duas partes: BO-LA.",
              "skill": "Sílabas"
            },
            {
              "question": "Qual é a primeira sílaba de MACACO?",
              "visual": "MA-CA-CO",
              "options": [
                "MA",
                "CA",
                "CO",
                "MO"
              ],
              "answer": "MA",
              "explanation": "MACACO começa com a sílaba MA.",
              "skill": "Sílabas"
            },
            {
              "question": "Qual palavra tem 3 sílabas?",
              "visual": "?",
              "options": [
                "Pato",
                "Casa",
                "Banana",
                "Sol"
              ],
              "answer": "Banana",
              "explanation": "BANANA tem três partes: BA-NA-NA.",
              "skill": "Contagem de sílabas"
            },
            {
              "question": "Complete a palavra: CA + SA =",
              "visual": "CA + SA",
              "options": [
                "Casa",
                "Cama",
                "Sapo",
                "Dado"
              ],
              "answer": "Casa",
              "explanation": "CA mais SA forma CASA.",
              "skill": "Formação de palavras"
            },
            {
              "question": "Qual é a última sílaba de SAPATO?",
              "visual": "SA-PA-TO",
              "options": [
                "SA",
                "PA",
                "TO",
                "SO"
              ],
              "answer": "TO",
              "explanation": "SAPATO termina com a sílaba TO.",
              "skill": "Sílabas"
            }
          ]
        },
        {
          "title": "Rio das Rimas",
          "icon": "🌊",
          "description": "Percepção sonora e rimas.",
          "questions": [
            {
              "question": "Qual palavra rima com PÃO?",
              "visual": "PÃO",
              "options": [
                "Mão",
                "Casa",
                "Bola",
                "Dedo"
              ],
              "answer": "Mão",
              "explanation": "Pão e mão terminam com som parecido.",
              "skill": "Rimas"
            },
            {
              "question": "Qual palavra rima com GATO?",
              "visual": "GATO",
              "options": [
                "Pato",
                "Mesa",
                "Sol",
                "Flor"
              ],
              "answer": "Pato",
              "explanation": "Gato e pato terminam com o som ATO.",
              "skill": "Rimas"
            },
            {
              "question": "Qual palavra rima com BALÃO?",
              "visual": "BALÃO",
              "options": [
                "Cão",
                "Livro",
                "Bola",
                "Lápis"
              ],
              "answer": "Cão",
              "explanation": "Balão e cão terminam com ÃO.",
              "skill": "Rimas"
            },
            {
              "question": "Qual palavra rima com FLOR?",
              "visual": "FLOR",
              "options": [
                "Amor",
                "Casa",
                "Pipa",
                "Dado"
              ],
              "answer": "Amor",
              "explanation": "Flor e amor terminam com som parecido.",
              "skill": "Rimas"
            },
            {
              "question": "Qual dupla tem rima?",
              "visual": "🎵",
              "options": [
                "Pato e gato",
                "Mesa e sol",
                "Dado e flor",
                "Livro e pão"
              ],
              "answer": "Pato e gato",
              "explanation": "Pato e gato terminam com o mesmo som.",
              "skill": "Rimas"
            }
          ]
        },
        {
          "title": "Loja das Palavras",
          "icon": "🛒",
          "description": "Leitura de palavras e associação com figuras.",
          "questions": [
            {
              "question": "Qual palavra combina com a figura?",
              "visual": "🐶",
              "options": [
                "Cachorro",
                "Bola",
                "Casa",
                "Pato"
              ],
              "answer": "Cachorro",
              "explanation": "A figura mostra um cachorro.",
              "skill": "Leitura de palavra"
            },
            {
              "question": "Qual palavra combina com a figura?",
              "visual": "🍎",
              "options": [
                "Maçã",
                "Mesa",
                "Lua",
                "Sapo"
              ],
              "answer": "Maçã",
              "explanation": "A figura mostra uma maçã.",
              "skill": "Leitura de palavra"
            },
            {
              "question": "Qual palavra combina com a figura?",
              "visual": "🏠",
              "options": [
                "Casa",
                "Bota",
                "Faca",
                "Dado"
              ],
              "answer": "Casa",
              "explanation": "A figura mostra uma casa.",
              "skill": "Leitura de palavra"
            },
            {
              "question": "Qual palavra representa um animal?",
              "visual": "🐾",
              "options": [
                "Gato",
                "Mesa",
                "Bola",
                "Lápis"
              ],
              "answer": "Gato",
              "explanation": "Gato é um animal.",
              "skill": "Vocabulário"
            },
            {
              "question": "Qual palavra representa um objeto escolar?",
              "visual": "🎒",
              "options": [
                "Caderno",
                "Peixe",
                "Árvore",
                "Cachorro"
              ],
              "answer": "Caderno",
              "explanation": "Caderno é usado na escola.",
              "skill": "Vocabulário"
            }
          ]
        },
        {
          "title": "Ponte das Frases",
          "icon": "🌉",
          "description": "Organização de frases simples.",
          "questions": [
            {
              "question": "Qual frase está completa?",
              "visual": "?",
              "options": [
                "O gato dorme.",
                "Gato o dorme",
                "Dorme o",
                "O gato"
              ],
              "answer": "O gato dorme.",
              "explanation": "A frase tem sentido completo: O gato dorme.",
              "skill": "Frase"
            },
            {
              "question": "Complete: A bola é __.",
              "visual": "A bola é ❓",
              "options": [
                "redonda",
                "comeu",
                "correu",
                "voou"
              ],
              "answer": "redonda",
              "explanation": "A bola pode ser redonda.",
              "skill": "Completar frase"
            },
            {
              "question": "Qual palavra completa: O pato nada no __.",
              "visual": "🦆 + 🌊",
              "options": [
                "rio",
                "caderno",
                "lápis",
                "sapato"
              ],
              "answer": "rio",
              "explanation": "O pato pode nadar no rio.",
              "skill": "Completar frase"
            },
            {
              "question": "Qual frase começa com letra maiúscula?",
              "visual": "?",
              "options": [
                "A menina canta.",
                "a menina canta.",
                "menina A canta",
                "canta menina"
              ],
              "answer": "A menina canta.",
              "explanation": "Frases começam com letra maiúscula.",
              "skill": "Maiúscula inicial"
            },
            {
              "question": "Qual frase termina com ponto final?",
              "visual": "?",
              "options": [
                "Eu gosto de ler.",
                "Eu gosto de ler",
                "Eu gosto de ler?",
                "Eu gosto de ler,"
              ],
              "answer": "Eu gosto de ler.",
              "explanation": "O ponto final encerra uma frase afirmativa.",
              "skill": "Pontuação"
            }
          ]
        },
        {
          "title": "Parque do Singular e Plural",
          "icon": "🎡",
          "description": "Um ou mais de um.",
          "questions": [
            {
              "question": "Qual palavra indica mais de uma bola?",
              "visual": "⚽ ⚽",
              "options": [
                "Bola",
                "Bolas",
                "Bolo",
                "Bala"
              ],
              "answer": "Bolas",
              "explanation": "Mais de uma bola vira bolas.",
              "skill": "Plural"
            },
            {
              "question": "Qual é o plural de GATO?",
              "visual": "🐱🐱",
              "options": [
                "Gato",
                "Gatos",
                "Gatas",
                "Gatinho"
              ],
              "answer": "Gatos",
              "explanation": "Mais de um gato: gatos.",
              "skill": "Plural"
            },
            {
              "question": "Qual palavra está no singular?",
              "visual": "1",
              "options": [
                "Caderno",
                "Cadernos",
                "Casas",
                "Bolas"
              ],
              "answer": "Caderno",
              "explanation": "Caderno indica apenas um.",
              "skill": "Singular"
            },
            {
              "question": "Complete: uma flor, duas __.",
              "visual": "🌸 🌸",
              "options": [
                "flor",
                "flores",
                "florar",
                "florzinha"
              ],
              "answer": "flores",
              "explanation": "Mais de uma flor: flores.",
              "skill": "Plural"
            },
            {
              "question": "Qual opção indica apenas um animal?",
              "visual": "1 animal",
              "options": [
                "Cachorro",
                "Cachorros",
                "Gatos",
                "Pássaros"
              ],
              "answer": "Cachorro",
              "explanation": "Cachorro no singular indica um animal.",
              "skill": "Singular"
            }
          ]
        },
        {
          "title": "Oficina da Pontuação",
          "icon": "🛠️",
          "description": "Ponto final, interrogação e exclamação.",
          "questions": [
            {
              "question": "Qual sinal usamos para fazer uma pergunta?",
              "visual": "Você gosta de ler __",
              "options": [
                "?",
                ".",
                "!",
                ","
              ],
              "answer": "?",
              "explanation": "Perguntas terminam com ponto de interrogação.",
              "skill": "Pontuação"
            },
            {
              "question": "Qual sinal mostra surpresa ou alegria?",
              "visual": "Que lindo __",
              "options": [
                "!",
                ".",
                "?",
                ":"
              ],
              "answer": "!",
              "explanation": "A exclamação mostra emoção, surpresa ou alegria.",
              "skill": "Pontuação"
            },
            {
              "question": "Qual sinal termina uma frase tranquila?",
              "visual": "Eu gosto da escola __",
              "options": [
                ".",
                "?",
                "!",
                ";"
              ],
              "answer": ".",
              "explanation": "O ponto final termina uma frase afirmativa.",
              "skill": "Pontuação"
            },
            {
              "question": "Qual frase é uma pergunta?",
              "visual": "?",
              "options": [
                "Você quer brincar?",
                "Eu vou brincar.",
                "Que legal!",
                "A bola caiu."
              ],
              "answer": "Você quer brincar?",
              "explanation": "A frase com ? é uma pergunta.",
              "skill": "Pontuação"
            },
            {
              "question": "Qual frase mostra alegria?",
              "visual": "?",
              "options": [
                "Que divertido!",
                "Você veio?",
                "Eu li um livro.",
                "A casa é azul."
              ],
              "answer": "Que divertido!",
              "explanation": "A exclamação mostra emoção ou alegria.",
              "skill": "Pontuação"
            }
          ]
        },
        {
          "title": "Trilha da Leitura",
          "icon": "📖",
          "description": "Compreensão de pequenos textos.",
          "questions": [
            {
              "question": "Leia: 'Lia tem um gato.' Quem tem um gato?",
              "visual": "Lia tem um gato.",
              "options": [
                "Lia",
                "Beto",
                "O pato",
                "A mãe"
              ],
              "answer": "Lia",
              "explanation": "O texto diz que Lia tem um gato.",
              "skill": "Interpretação"
            },
            {
              "question": "Leia: 'O sol apareceu de manhã.' O que apareceu?",
              "visual": "O sol apareceu de manhã.",
              "options": [
                "A lua",
                "O sol",
                "A chuva",
                "O vento"
              ],
              "answer": "O sol",
              "explanation": "O texto fala que o sol apareceu.",
              "skill": "Interpretação"
            },
            {
              "question": "Leia: 'Pedro comeu banana.' O que Pedro comeu?",
              "visual": "Pedro comeu banana.",
              "options": [
                "Maçã",
                "Banana",
                "Pão",
                "Bolo"
              ],
              "answer": "Banana",
              "explanation": "O texto diz que Pedro comeu banana.",
              "skill": "Interpretação"
            },
            {
              "question": "Leia: 'A menina pulou corda.' O que a menina fez?",
              "visual": "A menina pulou corda.",
              "options": [
                "Dormiu",
                "Pulou corda",
                "Cantou",
                "Nadou"
              ],
              "answer": "Pulou corda",
              "explanation": "A ação da menina foi pular corda.",
              "skill": "Interpretação"
            },
            {
              "question": "Leia: 'O cachorro correu no quintal.' Onde ele correu?",
              "visual": "O cachorro correu no quintal.",
              "options": [
                "Na sala",
                "No quintal",
                "Na escola",
                "No rio"
              ],
              "answer": "No quintal",
              "explanation": "O texto diz que o cachorro correu no quintal.",
              "skill": "Interpretação"
            }
          ]
        },
        {
          "title": "Castelo das Palavras",
          "icon": "🏰",
          "description": "Revisão geral de leitura e escrita.",
          "questions": [
            {
              "question": "Qual palavra começa e termina com a letra A?",
              "visual": "A _ _ A",
              "options": [
                "Arara",
                "Bola",
                "Casa",
                "Dado"
              ],
              "answer": "Arara",
              "explanation": "Arara começa com A e termina com A.",
              "skill": "Consciência fonológica"
            },
            {
              "question": "Qual palavra tem a sílaba PA?",
              "visual": "PA",
              "options": [
                "Pato",
                "Casa",
                "Lua",
                "Dado"
              ],
              "answer": "Pato",
              "explanation": "Pato começa com a sílaba PA.",
              "skill": "Sílabas"
            },
            {
              "question": "Qual palavra está escrita corretamente?",
              "visual": "?",
              "options": [
                "Bola",
                "Boal",
                "Labo",
                "Abol"
              ],
              "answer": "Bola",
              "explanation": "Bola é a escrita correta.",
              "skill": "Ortografia inicial"
            },
            {
              "question": "Qual palavra rima com CASA?",
              "visual": "CASA",
              "options": [
                "Asa",
                "Pão",
                "Flor",
                "Sol"
              ],
              "answer": "Asa",
              "explanation": "Casa e asa terminam com som parecido.",
              "skill": "Rimas"
            },
            {
              "question": "Complete: Eu gosto de __ livros.",
              "visual": "📚",
              "options": [
                "ler",
                "azul",
                "mesa",
                "pularam"
              ],
              "answer": "ler",
              "explanation": "A frase correta é: Eu gosto de ler livros.",
              "skill": "Completar frase"
            }
          ]
        }
      ]
    },
    {
      "id": "ciencias",
      "title": "Ciências",
      "shortTitle": "Ciências Kids",
      "icon": "🧪",
      "color": "#26a69a",
      "description": "Corpo humano, sentidos, animais, plantas, ambiente e descobertas.",
      "available": true,
      "phases": [
        {
          "title": "Meu Corpo",
          "icon": "🧍",
          "description": "Partes do corpo humano.",
          "questions": [
            {
              "question": "Qual parte usamos para ver?",
              "visual": "👀",
              "options": [
                "Olhos",
                "Pés",
                "Joelhos",
                "Cotovelos"
              ],
              "answer": "Olhos",
              "explanation": "Usamos os olhos para enxergar.",
              "skill": "Corpo humano"
            },
            {
              "question": "Qual parte usamos para ouvir?",
              "visual": "👂",
              "options": [
                "Boca",
                "Orelhas",
                "Mãos",
                "Nariz"
              ],
              "answer": "Orelhas",
              "explanation": "Usamos as orelhas para ouvir sons.",
              "skill": "Corpo humano"
            },
            {
              "question": "Qual parte usamos para cheirar?",
              "visual": "👃",
              "options": [
                "Nariz",
                "Pé",
                "Mão",
                "Braço"
              ],
              "answer": "Nariz",
              "explanation": "Usamos o nariz para sentir cheiros.",
              "skill": "Corpo humano"
            },
            {
              "question": "Qual parte usamos para segurar objetos?",
              "visual": "✋",
              "options": [
                "Mãos",
                "Olhos",
                "Cabelos",
                "Joelhos"
              ],
              "answer": "Mãos",
              "explanation": "Usamos as mãos para pegar e segurar objetos.",
              "skill": "Corpo humano"
            },
            {
              "question": "Qual parte usamos para caminhar?",
              "visual": "🦶",
              "options": [
                "Pés",
                "Orelhas",
                "Nariz",
                "Dentes"
              ],
              "answer": "Pés",
              "explanation": "Usamos os pés para andar e correr.",
              "skill": "Corpo humano"
            }
          ]
        },
        {
          "title": "Cinco Sentidos",
          "icon": "🌟",
          "description": "Visão, audição, olfato, paladar e tato.",
          "questions": [
            {
              "question": "Qual sentido usamos para sentir sabores?",
              "visual": "🍓",
              "options": [
                "Paladar",
                "Visão",
                "Audição",
                "Tato"
              ],
              "answer": "Paladar",
              "explanation": "O paladar nos ajuda a sentir sabores.",
              "skill": "Cinco sentidos"
            },
            {
              "question": "Qual sentido usamos para sentir se algo é macio?",
              "visual": "🧸",
              "options": [
                "Tato",
                "Olfato",
                "Visão",
                "Paladar"
              ],
              "answer": "Tato",
              "explanation": "O tato nos ajuda a sentir texturas como macio ou áspero.",
              "skill": "Cinco sentidos"
            },
            {
              "question": "Qual sentido usamos para ouvir música?",
              "visual": "🎵",
              "options": [
                "Audição",
                "Visão",
                "Olfato",
                "Tato"
              ],
              "answer": "Audição",
              "explanation": "A audição nos ajuda a ouvir sons.",
              "skill": "Cinco sentidos"
            },
            {
              "question": "Qual sentido usamos para sentir cheiro de flor?",
              "visual": "🌷",
              "options": [
                "Olfato",
                "Paladar",
                "Tato",
                "Audição"
              ],
              "answer": "Olfato",
              "explanation": "O olfato nos ajuda a sentir cheiros.",
              "skill": "Cinco sentidos"
            },
            {
              "question": "Qual sentido usamos para ver as cores?",
              "visual": "🌈",
              "options": [
                "Visão",
                "Audição",
                "Paladar",
                "Olfato"
              ],
              "answer": "Visão",
              "explanation": "A visão nos ajuda a enxergar cores e formas.",
              "skill": "Cinco sentidos"
            }
          ]
        },
        {
          "title": "Higiene e Saúde",
          "icon": "🧼",
          "description": "Cuidados diários com o corpo.",
          "questions": [
            {
              "question": "O que devemos fazer antes de comer?",
              "visual": "🍽️",
              "options": [
                "Lavar as mãos",
                "Sujar as mãos",
                "Dormir",
                "Correr"
              ],
              "answer": "Lavar as mãos",
              "explanation": "Lavar as mãos ajuda a evitar micróbios.",
              "skill": "Higiene"
            },
            {
              "question": "Qual objeto usamos para escovar os dentes?",
              "visual": "🪥",
              "options": [
                "Escova de dentes",
                "Colher",
                "Lápis",
                "Tesoura"
              ],
              "answer": "Escova de dentes",
              "explanation": "A escova de dentes ajuda na limpeza da boca.",
              "skill": "Higiene bucal"
            },
            {
              "question": "Tomar banho ajuda a manter o corpo...",
              "visual": "🚿",
              "options": [
                "Limpo",
                "Sujo",
                "Molhado para sempre",
                "Com fome"
              ],
              "answer": "Limpo",
              "explanation": "O banho ajuda a limpar o corpo.",
              "skill": "Higiene"
            },
            {
              "question": "Dormir bem ajuda o corpo a...",
              "visual": "😴",
              "options": [
                "Descansar",
                "Ficar mais sujo",
                "Esquecer tudo",
                "Parar de crescer"
              ],
              "answer": "Descansar",
              "explanation": "O sono ajuda o corpo e a mente a descansarem.",
              "skill": "Saúde"
            },
            {
              "question": "Qual alimento é mais saudável para o lanche?",
              "visual": "🍎 🍭",
              "options": [
                "Maçã",
                "Bala",
                "Pirulito",
                "Refrigerante"
              ],
              "answer": "Maçã",
              "explanation": "Frutas ajudam na alimentação saudável.",
              "skill": "Alimentação saudável"
            }
          ]
        },
        {
          "title": "Mundo dos Animais",
          "icon": "🐾",
          "description": "Animais e suas características.",
          "questions": [
            {
              "question": "Qual animal vive na água?",
              "visual": "🌊",
              "options": [
                "Peixe",
                "Galinha",
                "Cachorro",
                "Gato"
              ],
              "answer": "Peixe",
              "explanation": "O peixe vive na água.",
              "skill": "Animais"
            },
            {
              "question": "Qual animal tem asas?",
              "visual": "🪽",
              "options": [
                "Pássaro",
                "Cobra",
                "Peixe",
                "Formiga"
              ],
              "answer": "Pássaro",
              "explanation": "O pássaro tem asas.",
              "skill": "Animais"
            },
            {
              "question": "Qual animal costuma miar?",
              "visual": "🐱",
              "options": [
                "Gato",
                "Cachorro",
                "Vaca",
                "Sapo"
              ],
              "answer": "Gato",
              "explanation": "O gato costuma miar.",
              "skill": "Animais"
            },
            {
              "question": "Qual animal produz leite para seus filhotes?",
              "visual": "🐄",
              "options": [
                "Vaca",
                "Galinha",
                "Peixe",
                "Borboleta"
              ],
              "answer": "Vaca",
              "explanation": "A vaca é mamífero e produz leite.",
              "skill": "Animais"
            },
            {
              "question": "Qual animal nasce de ovo?",
              "visual": "🥚",
              "options": [
                "Pintinho",
                "Cachorro",
                "Gato",
                "Cavalo"
              ],
              "answer": "Pintinho",
              "explanation": "O pintinho nasce de um ovo.",
              "skill": "Animais"
            }
          ]
        },
        {
          "title": "Jardim das Plantas",
          "icon": "🌱",
          "description": "Partes das plantas e cuidados.",
          "questions": [
            {
              "question": "O que a planta precisa para crescer?",
              "visual": "🌱",
              "options": [
                "Água e luz",
                "Somente brinquedos",
                "Chocolate",
                "Areia sem água"
              ],
              "answer": "Água e luz",
              "explanation": "Plantas precisam de água, luz e cuidados.",
              "skill": "Plantas"
            },
            {
              "question": "Qual parte da planta fica geralmente no solo?",
              "visual": "🌿",
              "options": [
                "Raiz",
                "Flor",
                "Fruta",
                "Folha"
              ],
              "answer": "Raiz",
              "explanation": "A raiz ajuda a planta a se fixar e absorver água.",
              "skill": "Partes da planta"
            },
            {
              "question": "Qual parte pode virar fruto em muitas plantas?",
              "visual": "🌸",
              "options": [
                "Flor",
                "Pedra",
                "Brinquedo",
                "Vidro"
              ],
              "answer": "Flor",
              "explanation": "Em muitas plantas, a flor participa da formação do fruto.",
              "skill": "Partes da planta"
            },
            {
              "question": "Qual parte da planta costuma ser verde?",
              "visual": "🍃",
              "options": [
                "Folha",
                "Raio",
                "Sapato",
                "Mesa"
              ],
              "answer": "Folha",
              "explanation": "As folhas de muitas plantas são verdes.",
              "skill": "Partes da planta"
            },
            {
              "question": "Cuidar de uma planta significa...",
              "visual": "🪴",
              "options": [
                "Regar e proteger",
                "Arrancar sempre",
                "Nunca dar água",
                "Deixar no lixo"
              ],
              "answer": "Regar e proteger",
              "explanation": "As plantas precisam de cuidado para viver.",
              "skill": "Cuidados com plantas"
            }
          ]
        },
        {
          "title": "Água e Ar",
          "icon": "💧",
          "description": "Elementos importantes para a vida.",
          "questions": [
            {
              "question": "A água que podemos beber deve estar...",
              "visual": "🥤",
              "options": [
                "Limpa",
                "Suja",
                "Com lixo",
                "Com terra"
              ],
              "answer": "Limpa",
              "explanation": "A água para beber deve ser limpa e segura.",
              "skill": "Água"
            },
            {
              "question": "Qual atitude economiza água?",
              "visual": "🚰",
              "options": [
                "Fechar a torneira",
                "Deixar a torneira aberta",
                "Brincar de desperdiçar",
                "Lavar a calçada todo dia"
              ],
              "answer": "Fechar a torneira",
              "explanation": "Fechar a torneira evita desperdício de água.",
              "skill": "Economia de água"
            },
            {
              "question": "Nós respiramos...",
              "visual": "🌬️",
              "options": [
                "Ar",
                "Pedra",
                "Areia",
                "Brinquedo"
              ],
              "answer": "Ar",
              "explanation": "O ar é importante para a respiração.",
              "skill": "Ar"
            },
            {
              "question": "O vento é o ar em...",
              "visual": "🍃",
              "options": [
                "Movimento",
                "Sono",
                "Comida",
                "Silêncio"
              ],
              "answer": "Movimento",
              "explanation": "O vento é o ar se movimentando.",
              "skill": "Ar"
            },
            {
              "question": "Qual destes é um uso da água?",
              "visual": "💧",
              "options": [
                "Tomar banho",
                "Desenhar com lápis",
                "Pular corda",
                "Ler livro"
              ],
              "answer": "Tomar banho",
              "explanation": "Usamos água para tomar banho e cuidar da higiene.",
              "skill": "Uso da água"
            }
          ]
        },
        {
          "title": "Dia e Noite",
          "icon": "🌞",
          "description": "Céu, Sol, Lua e rotina.",
          "questions": [
            {
              "question": "O que geralmente vemos no céu durante o dia?",
              "visual": "🌞",
              "options": [
                "Sol",
                "Só estrelas",
                "Lanterna",
                "Guarda-chuva"
              ],
              "answer": "Sol",
              "explanation": "Durante o dia, geralmente vemos o Sol iluminando.",
              "skill": "Dia e noite"
            },
            {
              "question": "O que pode aparecer no céu à noite?",
              "visual": "🌙",
              "options": [
                "Lua",
                "Caderno",
                "Sapato",
                "Mesa"
              ],
              "answer": "Lua",
              "explanation": "A Lua pode ser vista à noite.",
              "skill": "Dia e noite"
            },
            {
              "question": "Quando costuma ficar mais claro?",
              "visual": "🌞🌙",
              "options": [
                "De dia",
                "De noite",
                "No armário",
                "No escuro"
              ],
              "answer": "De dia",
              "explanation": "Durante o dia há mais luz do Sol.",
              "skill": "Dia e noite"
            },
            {
              "question": "Qual atividade fazemos para descansar à noite?",
              "visual": "😴",
              "options": [
                "Dormir",
                "Escovar o chão",
                "Plantar nuvens",
                "Comer pedra"
              ],
              "answer": "Dormir",
              "explanation": "Dormir ajuda o corpo a descansar.",
              "skill": "Rotina"
            },
            {
              "question": "O Sol ajuda a iluminar e aquecer a...",
              "visual": "🌎",
              "options": [
                "Terra",
                "Mochila",
                "Tesoura",
                "Borracha"
              ],
              "answer": "Terra",
              "explanation": "O Sol ilumina e aquece nosso planeta.",
              "skill": "Sol"
            }
          ]
        },
        {
          "title": "Planeta Limpo",
          "icon": "🌍",
          "description": "Meio ambiente e reciclagem.",
          "questions": [
            {
              "question": "Onde devemos jogar papel usado?",
              "visual": "🗑️",
              "options": [
                "No lixo correto",
                "No chão",
                "No rio",
                "Na rua"
              ],
              "answer": "No lixo correto",
              "explanation": "Jogar lixo no lugar certo ajuda o ambiente.",
              "skill": "Meio ambiente"
            },
            {
              "question": "Qual atitude ajuda a natureza?",
              "visual": "🌳",
              "options": [
                "Plantar árvores",
                "Jogar lixo no chão",
                "Desperdiçar água",
                "Quebrar plantas"
              ],
              "answer": "Plantar árvores",
              "explanation": "Plantar e cuidar de árvores ajuda a natureza.",
              "skill": "Meio ambiente"
            },
            {
              "question": "O que podemos reciclar?",
              "visual": "♻️",
              "options": [
                "Papel limpo",
                "Comida estragada",
                "Animal",
                "Nuvem"
              ],
              "answer": "Papel limpo",
              "explanation": "Papéis limpos podem ser reciclados.",
              "skill": "Reciclagem"
            },
            {
              "question": "Para cuidar da escola, devemos...",
              "visual": "🏫",
              "options": [
                "Manter limpa",
                "Rabiscar paredes",
                "Jogar lixo no chão",
                "Quebrar cadeiras"
              ],
              "answer": "Manter limpa",
              "explanation": "Cuidar da escola ajuda todos.",
              "skill": "Cuidado coletivo"
            },
            {
              "question": "Qual lugar precisa de cuidado?",
              "visual": "🌍",
              "options": [
                "Todo o planeta",
                "Só meu quarto",
                "Nenhum lugar",
                "Só a mochila"
              ],
              "answer": "Todo o planeta",
              "explanation": "O planeta inteiro precisa de cuidado.",
              "skill": "Meio ambiente"
            }
          ]
        },
        {
          "title": "Alimentos e Energia",
          "icon": "🍽️",
          "description": "Alimentação e hábitos saudáveis.",
          "questions": [
            {
              "question": "Qual alimento é uma fruta?",
              "visual": "🍌",
              "options": [
                "Banana",
                "Borracha",
                "Livro",
                "Cadeira"
              ],
              "answer": "Banana",
              "explanation": "Banana é uma fruta.",
              "skill": "Alimentação"
            },
            {
              "question": "Beber água ajuda o corpo a ficar...",
              "visual": "💧",
              "options": [
                "Hidratado",
                "Enferrujado",
                "Com sono para sempre",
                "Invisível"
              ],
              "answer": "Hidratado",
              "explanation": "A água ajuda na hidratação do corpo.",
              "skill": "Saúde"
            },
            {
              "question": "Qual refeição costuma acontecer pela manhã?",
              "visual": "🌅",
              "options": [
                "Café da manhã",
                "Jantar",
                "Ceia",
                "Sobremesa da noite"
              ],
              "answer": "Café da manhã",
              "explanation": "O café da manhã geralmente acontece de manhã.",
              "skill": "Rotina alimentar"
            },
            {
              "question": "Qual alimento deve ser consumido com cuidado, sem exagero?",
              "visual": "🍬",
              "options": [
                "Doce",
                "Água",
                "Arroz",
                "Feijão"
              ],
              "answer": "Doce",
              "explanation": "Doces podem ser gostosos, mas não devem ser consumidos em excesso.",
              "skill": "Alimentação equilibrada"
            },
            {
              "question": "Comer alimentos variados ajuda o corpo a...",
              "visual": "🥗",
              "options": [
                "Ter energia",
                "Parar de crescer",
                "Virar brinquedo",
                "Não precisar dormir"
              ],
              "answer": "Ter energia",
              "explanation": "Alimentos variados ajudam o corpo a ter energia e crescer saudável.",
              "skill": "Alimentação saudável"
            }
          ]
        },
        {
          "title": "Laboratório Curioso",
          "icon": "🔬",
          "description": "Observação, materiais e revisão de ciências.",
          "questions": [
            {
              "question": "Qual material é transparente?",
              "visual": "🪟",
              "options": [
                "Vidro",
                "Pedra",
                "Madeira",
                "Barro"
              ],
              "answer": "Vidro",
              "explanation": "O vidro geralmente deixa a luz passar, por isso é transparente.",
              "skill": "Materiais"
            },
            {
              "question": "Qual objeto pode flutuar com facilidade na água?",
              "visual": "🪶",
              "options": [
                "Folha seca",
                "Pedra pesada",
                "Moeda",
                "Tijolo"
              ],
              "answer": "Folha seca",
              "explanation": "Uma folha seca é leve e pode flutuar.",
              "skill": "Observação"
            },
            {
              "question": "Quando observamos algo com atenção, estamos...",
              "visual": "👀",
              "options": [
                "Investigando",
                "Escondendo",
                "Quebrando",
                "Apagando"
              ],
              "answer": "Investigando",
              "explanation": "Observar com atenção é uma atitude de investigação.",
              "skill": "Investigação científica"
            },
            {
              "question": "Qual atitude é segura no laboratório da escola?",
              "visual": "🧪",
              "options": [
                "Ouvir a professora",
                "Correr",
                "Colocar tudo na boca",
                "Mexer sem pedir"
              ],
              "answer": "Ouvir a professora",
              "explanation": "Seguir orientações ajuda a manter a segurança.",
              "skill": "Segurança"
            },
            {
              "question": "Qual item pertence à natureza?",
              "visual": "🌿",
              "options": [
                "Árvore",
                "Controle remoto",
                "Caderno",
                "Lápis"
              ],
              "answer": "Árvore",
              "explanation": "A árvore é um ser vivo da natureza.",
              "skill": "Natureza"
            }
          ]
        }
      ]
    },
    {
      "id": "ingles",
      "title": "Inglês",
      "shortTitle": "English Kids",
      "icon": "🌎",
      "color": "#42a5f5",
      "description": "Cores, números, animais, família, escola e vocabulário inicial.",
      "available": true,
      "phases": [
        {
          "title": "Hello!",
          "icon": "👋",
          "description": "Cumprimentos e expressões simples.",
          "questions": [
            {
              "question": "Como dizemos 'olá' em inglês?",
              "visual": "👋",
              "options": [
                "Hello",
                "Bye",
                "Dog",
                "Blue"
              ],
              "answer": "Hello",
              "explanation": "Hello significa olá.",
              "skill": "Greetings"
            },
            {
              "question": "Como dizemos 'tchau' em inglês?",
              "visual": "👋",
              "options": [
                "Bye",
                "Hi",
                "Cat",
                "Red"
              ],
              "answer": "Bye",
              "explanation": "Bye significa tchau.",
              "skill": "Greetings"
            },
            {
              "question": "Qual palavra também significa 'olá'?",
              "visual": "🙂",
              "options": [
                "Hi",
                "Book",
                "Table",
                "Run"
              ],
              "answer": "Hi",
              "explanation": "Hi também é usado para dizer olá.",
              "skill": "Greetings"
            },
            {
              "question": "Como responder a 'Good morning'?",
              "visual": "🌅",
              "options": [
                "Good morning",
                "Good night",
                "Dog",
                "Apple"
              ],
              "answer": "Good morning",
              "explanation": "Podemos responder Good morning pela manhã.",
              "skill": "Greetings"
            },
            {
              "question": "O que significa 'Good night'?",
              "visual": "🌙",
              "options": [
                "Boa noite",
                "Bom dia",
                "Maçã",
                "Gato"
              ],
              "answer": "Boa noite",
              "explanation": "Good night significa boa noite.",
              "skill": "Greetings"
            }
          ]
        },
        {
          "title": "Colors",
          "icon": "🎨",
          "description": "Cores em inglês.",
          "questions": [
            {
              "question": "Como dizemos vermelho em inglês?",
              "visual": "🔴",
              "options": [
                "Red",
                "Blue",
                "Green",
                "Yellow"
              ],
              "answer": "Red",
              "explanation": "Red significa vermelho.",
              "skill": "Colors"
            },
            {
              "question": "Como dizemos azul em inglês?",
              "visual": "🔵",
              "options": [
                "Blue",
                "Red",
                "Black",
                "White"
              ],
              "answer": "Blue",
              "explanation": "Blue significa azul.",
              "skill": "Colors"
            },
            {
              "question": "Como dizemos amarelo em inglês?",
              "visual": "🟡",
              "options": [
                "Yellow",
                "Green",
                "Pink",
                "Brown"
              ],
              "answer": "Yellow",
              "explanation": "Yellow significa amarelo.",
              "skill": "Colors"
            },
            {
              "question": "Qual cor é Green?",
              "visual": "Green",
              "options": [
                "Verde",
                "Preto",
                "Roxo",
                "Branco"
              ],
              "answer": "Verde",
              "explanation": "Green significa verde.",
              "skill": "Colors"
            },
            {
              "question": "Qual cor é Pink?",
              "visual": "Pink",
              "options": [
                "Rosa",
                "Azul",
                "Cinza",
                "Marrom"
              ],
              "answer": "Rosa",
              "explanation": "Pink significa rosa.",
              "skill": "Colors"
            }
          ]
        },
        {
          "title": "Numbers",
          "icon": "🔢",
          "description": "Números de 1 a 10 em inglês.",
          "questions": [
            {
              "question": "Como dizemos 1 em inglês?",
              "visual": "1",
              "options": [
                "One",
                "Two",
                "Three",
                "Ten"
              ],
              "answer": "One",
              "explanation": "One significa um.",
              "skill": "Numbers"
            },
            {
              "question": "Como dizemos 2 em inglês?",
              "visual": "2",
              "options": [
                "Two",
                "One",
                "Four",
                "Five"
              ],
              "answer": "Two",
              "explanation": "Two significa dois.",
              "skill": "Numbers"
            },
            {
              "question": "Como dizemos 5 em inglês?",
              "visual": "5",
              "options": [
                "Five",
                "Six",
                "Seven",
                "Four"
              ],
              "answer": "Five",
              "explanation": "Five significa cinco.",
              "skill": "Numbers"
            },
            {
              "question": "Qual número é Ten?",
              "visual": "Ten",
              "options": [
                8,
                9,
                10,
                7
              ],
              "answer": 10,
              "explanation": "Ten significa dez.",
              "skill": "Numbers"
            },
            {
              "question": "Qual número é Seven?",
              "visual": "Seven",
              "options": [
                5,
                6,
                7,
                8
              ],
              "answer": 7,
              "explanation": "Seven significa sete.",
              "skill": "Numbers"
            }
          ]
        },
        {
          "title": "Animals",
          "icon": "🐾",
          "description": "Animais em inglês.",
          "questions": [
            {
              "question": "Como dizemos gato em inglês?",
              "visual": "🐱",
              "options": [
                "Cat",
                "Dog",
                "Fish",
                "Bird"
              ],
              "answer": "Cat",
              "explanation": "Cat significa gato.",
              "skill": "Animals"
            },
            {
              "question": "Como dizemos cachorro em inglês?",
              "visual": "🐶",
              "options": [
                "Dog",
                "Cat",
                "Cow",
                "Duck"
              ],
              "answer": "Dog",
              "explanation": "Dog significa cachorro.",
              "skill": "Animals"
            },
            {
              "question": "Como dizemos peixe em inglês?",
              "visual": "🐟",
              "options": [
                "Fish",
                "Bird",
                "Horse",
                "Pig"
              ],
              "answer": "Fish",
              "explanation": "Fish significa peixe.",
              "skill": "Animals"
            },
            {
              "question": "Qual animal é Bird?",
              "visual": "🐦",
              "options": [
                "Pássaro",
                "Gato",
                "Vaca",
                "Sapo"
              ],
              "answer": "Pássaro",
              "explanation": "Bird significa pássaro.",
              "skill": "Animals"
            },
            {
              "question": "Qual animal é Cow?",
              "visual": "🐄",
              "options": [
                "Vaca",
                "Cachorro",
                "Peixe",
                "Gato"
              ],
              "answer": "Vaca",
              "explanation": "Cow significa vaca.",
              "skill": "Animals"
            }
          ]
        },
        {
          "title": "Family",
          "icon": "👨‍👩‍👧",
          "description": "Família em inglês.",
          "questions": [
            {
              "question": "Como dizemos mãe em inglês?",
              "visual": "👩",
              "options": [
                "Mother",
                "Father",
                "Brother",
                "Sister"
              ],
              "answer": "Mother",
              "explanation": "Mother significa mãe.",
              "skill": "Family"
            },
            {
              "question": "Como dizemos pai em inglês?",
              "visual": "👨",
              "options": [
                "Father",
                "Mother",
                "Baby",
                "Grandma"
              ],
              "answer": "Father",
              "explanation": "Father significa pai.",
              "skill": "Family"
            },
            {
              "question": "Como dizemos irmão em inglês?",
              "visual": "👦",
              "options": [
                "Brother",
                "Sister",
                "Mother",
                "Dog"
              ],
              "answer": "Brother",
              "explanation": "Brother significa irmão.",
              "skill": "Family"
            },
            {
              "question": "Como dizemos irmã em inglês?",
              "visual": "👧",
              "options": [
                "Sister",
                "Brother",
                "Father",
                "Cat"
              ],
              "answer": "Sister",
              "explanation": "Sister significa irmã.",
              "skill": "Family"
            },
            {
              "question": "O que significa Baby?",
              "visual": "👶",
              "options": [
                "Bebê",
                "Avó",
                "Pai",
                "Mãe"
              ],
              "answer": "Bebê",
              "explanation": "Baby significa bebê.",
              "skill": "Family"
            }
          ]
        },
        {
          "title": "School",
          "icon": "🎒",
          "description": "Objetos escolares em inglês.",
          "questions": [
            {
              "question": "Como dizemos livro em inglês?",
              "visual": "📘",
              "options": [
                "Book",
                "Pencil",
                "Chair",
                "Door"
              ],
              "answer": "Book",
              "explanation": "Book significa livro.",
              "skill": "School objects"
            },
            {
              "question": "Como dizemos lápis em inglês?",
              "visual": "✏️",
              "options": [
                "Pencil",
                "Book",
                "Table",
                "Bag"
              ],
              "answer": "Pencil",
              "explanation": "Pencil significa lápis.",
              "skill": "School objects"
            },
            {
              "question": "Como dizemos mochila em inglês?",
              "visual": "🎒",
              "options": [
                "Bag",
                "Pen",
                "Desk",
                "Ball"
              ],
              "answer": "Bag",
              "explanation": "Bag pode significar bolsa ou mochila.",
              "skill": "School objects"
            },
            {
              "question": "O que significa Teacher?",
              "visual": "👩‍🏫",
              "options": [
                "Professora",
                "Aluno",
                "Livro",
                "Mesa"
              ],
              "answer": "Professora",
              "explanation": "Teacher significa professor ou professora.",
              "skill": "School people"
            },
            {
              "question": "O que significa Student?",
              "visual": "🧒",
              "options": [
                "Aluno",
                "Professor",
                "Caderno",
                "Porta"
              ],
              "answer": "Aluno",
              "explanation": "Student significa aluno ou estudante.",
              "skill": "School people"
            }
          ]
        },
        {
          "title": "Fruits and Food",
          "icon": "🍎",
          "description": "Frutas e alimentos em inglês.",
          "questions": [
            {
              "question": "Como dizemos maçã em inglês?",
              "visual": "🍎",
              "options": [
                "Apple",
                "Banana",
                "Milk",
                "Bread"
              ],
              "answer": "Apple",
              "explanation": "Apple significa maçã.",
              "skill": "Food"
            },
            {
              "question": "Como dizemos banana em inglês?",
              "visual": "🍌",
              "options": [
                "Banana",
                "Apple",
                "Water",
                "Rice"
              ],
              "answer": "Banana",
              "explanation": "Banana também é banana em inglês, com pronúncia diferente.",
              "skill": "Food"
            },
            {
              "question": "Como dizemos água em inglês?",
              "visual": "💧",
              "options": [
                "Water",
                "Milk",
                "Juice",
                "Cake"
              ],
              "answer": "Water",
              "explanation": "Water significa água.",
              "skill": "Food"
            },
            {
              "question": "O que significa Milk?",
              "visual": "🥛",
              "options": [
                "Leite",
                "Pão",
                "Maçã",
                "Água"
              ],
              "answer": "Leite",
              "explanation": "Milk significa leite.",
              "skill": "Food"
            },
            {
              "question": "O que significa Bread?",
              "visual": "🍞",
              "options": [
                "Pão",
                "Bolo",
                "Suco",
                "Arroz"
              ],
              "answer": "Pão",
              "explanation": "Bread significa pão.",
              "skill": "Food"
            }
          ]
        },
        {
          "title": "My Body",
          "icon": "🧍",
          "description": "Partes do corpo em inglês.",
          "questions": [
            {
              "question": "Como dizemos mão em inglês?",
              "visual": "✋",
              "options": [
                "Hand",
                "Foot",
                "Eye",
                "Ear"
              ],
              "answer": "Hand",
              "explanation": "Hand significa mão.",
              "skill": "Body"
            },
            {
              "question": "Como dizemos pé em inglês?",
              "visual": "🦶",
              "options": [
                "Foot",
                "Hand",
                "Nose",
                "Mouth"
              ],
              "answer": "Foot",
              "explanation": "Foot significa pé.",
              "skill": "Body"
            },
            {
              "question": "Como dizemos olhos em inglês?",
              "visual": "👀",
              "options": [
                "Eyes",
                "Ears",
                "Hands",
                "Legs"
              ],
              "answer": "Eyes",
              "explanation": "Eyes significa olhos.",
              "skill": "Body"
            },
            {
              "question": "O que significa Nose?",
              "visual": "👃",
              "options": [
                "Nariz",
                "Boca",
                "Olho",
                "Mão"
              ],
              "answer": "Nariz",
              "explanation": "Nose significa nariz.",
              "skill": "Body"
            },
            {
              "question": "O que significa Mouth?",
              "visual": "👄",
              "options": [
                "Boca",
                "Orelha",
                "Pé",
                "Dedo"
              ],
              "answer": "Boca",
              "explanation": "Mouth significa boca.",
              "skill": "Body"
            }
          ]
        },
        {
          "title": "Feelings and Actions",
          "icon": "😊",
          "description": "Sentimentos e ações simples.",
          "questions": [
            {
              "question": "O que significa Happy?",
              "visual": "😊",
              "options": [
                "Feliz",
                "Triste",
                "Cansado",
                "Bravo"
              ],
              "answer": "Feliz",
              "explanation": "Happy significa feliz.",
              "skill": "Feelings"
            },
            {
              "question": "O que significa Sad?",
              "visual": "😢",
              "options": [
                "Triste",
                "Feliz",
                "Com fome",
                "Azul"
              ],
              "answer": "Triste",
              "explanation": "Sad significa triste.",
              "skill": "Feelings"
            },
            {
              "question": "Como dizemos correr em inglês?",
              "visual": "🏃",
              "options": [
                "Run",
                "Sit",
                "Eat",
                "Sleep"
              ],
              "answer": "Run",
              "explanation": "Run significa correr.",
              "skill": "Actions"
            },
            {
              "question": "Como dizemos pular em inglês?",
              "visual": "🤸",
              "options": [
                "Jump",
                "Read",
                "Drink",
                "Look"
              ],
              "answer": "Jump",
              "explanation": "Jump significa pular.",
              "skill": "Actions"
            },
            {
              "question": "O que significa Sleep?",
              "visual": "😴",
              "options": [
                "Dormir",
                "Comer",
                "Brincar",
                "Ler"
              ],
              "answer": "Dormir",
              "explanation": "Sleep significa dormir.",
              "skill": "Actions"
            }
          ]
        },
        {
          "title": "English Challenge",
          "icon": "🏆",
          "description": "Revisão geral de inglês.",
          "questions": [
            {
              "question": "Qual opção significa 'Eu sou feliz'?",
              "visual": "I am happy",
              "options": [
                "Eu sou feliz",
                "Eu sou gato",
                "Eu vejo azul",
                "Eu tenho pão"
              ],
              "answer": "Eu sou feliz",
              "explanation": "I am happy significa Eu sou feliz.",
              "skill": "Review"
            },
            {
              "question": "Qual palavra completa: The apple is __.",
              "visual": "🍎 🔴",
              "options": [
                "red",
                "blue",
                "dog",
                "run"
              ],
              "answer": "red",
              "explanation": "A maçã da figura é vermelha. Red significa vermelho.",
              "skill": "Colors and food"
            },
            {
              "question": "Qual palavra completa: One, two, __",
              "visual": "1, 2, ❓",
              "options": [
                "three",
                "ten",
                "cat",
                "blue"
              ],
              "answer": "three",
              "explanation": "Depois de one e two vem three.",
              "skill": "Numbers"
            },
            {
              "question": "Qual frase combina com 👋?",
              "visual": "👋",
              "options": [
                "Hello!",
                "Good night!",
                "I am sad.",
                "It is a dog."
              ],
              "answer": "Hello!",
              "explanation": "Hello é uma saudação usada para dizer olá.",
              "skill": "Greetings"
            },
            {
              "question": "Qual palavra é um animal em inglês?",
              "visual": "🐾",
              "options": [
                "Dog",
                "Red",
                "Book",
                "Water"
              ],
              "answer": "Dog",
              "explanation": "Dog significa cachorro, que é um animal.",
              "skill": "Review"
            }
          ]
        }
      ]
    },
    {
      "id": "pensamento-computacional",
      "title": "Pensamento Computacional",
      "shortTitle": "Computação Kids",
      "icon": "💻",
      "color": "#ff9800",
      "description": "Sequências, padrões, algoritmos, lógica, direções e depuração.",
      "available": true,
      "phases": [
        {
          "title": "Sequências Mágicas",
          "icon": "✨",
          "description": "Ordem de passos e sequências.",
          "questions": [
            {
              "question": "Qual vem depois nesta sequência?",
              "visual": "🔴 🔵 🔴 🔵 ❓",
              "options": [
                "🔴",
                "🔵",
                "🟢",
                "🟡"
              ],
              "answer": "🔴",
              "explanation": "O padrão alterna vermelho e azul. Depois do azul vem vermelho.",
              "skill": "Sequências"
            },
            {
              "question": "Para escovar os dentes, qual passo vem primeiro?",
              "visual": "🪥",
              "options": [
                "Pegar a escova",
                "Guardar a escova",
                "Sair correndo",
                "Dormir"
              ],
              "answer": "Pegar a escova",
              "explanation": "Antes de escovar, precisamos pegar a escova.",
              "skill": "Sequência de ações"
            },
            {
              "question": "Qual número continua a sequência: 1, 2, 3, __?",
              "visual": "1 2 3 ❓",
              "options": [
                4,
                5,
                6,
                7
              ],
              "answer": 4,
              "explanation": "A sequência aumenta de 1 em 1.",
              "skill": "Sequências"
            },
            {
              "question": "Qual passo vem depois de 'abrir o livro'?",
              "visual": "📖",
              "options": [
                "Ler a página",
                "Fechar antes de ler",
                "Guardar sem usar",
                "Apagar o livro"
              ],
              "answer": "Ler a página",
              "explanation": "Depois de abrir o livro, podemos ler a página.",
              "skill": "Sequência de ações"
            },
            {
              "question": "Complete o padrão: 🐶 🐱 🐶 🐱 __",
              "visual": "🐶 🐱 🐶 🐱 ❓",
              "options": [
                "🐶",
                "🐱",
                "🐭",
                "🐰"
              ],
              "answer": "🐶",
              "explanation": "O padrão alterna cachorro e gato.",
              "skill": "Padrões"
            }
          ]
        },
        {
          "title": "Padrões Secretos",
          "icon": "🧩",
          "description": "Identificação e continuação de padrões.",
          "questions": [
            {
              "question": "Qual figura completa: ⭐ ⭐ 🌙 ⭐ ⭐ __?",
              "visual": "⭐ ⭐ 🌙 ⭐ ⭐ ❓",
              "options": [
                "🌙",
                "⭐",
                "☀️",
                "⚪"
              ],
              "answer": "🌙",
              "explanation": "O padrão é duas estrelas e uma lua.",
              "skill": "Padrões"
            },
            {
              "question": "Qual cor falta: 🟢 🟢 🟡 🟢 🟢 __?",
              "visual": "🟢 🟢 🟡 🟢 🟢 ❓",
              "options": [
                "🟡",
                "🟢",
                "🔴",
                "🔵"
              ],
              "answer": "🟡",
              "explanation": "O padrão é dois verdes e um amarelo.",
              "skill": "Padrões"
            },
            {
              "question": "Qual sequência está organizada do menor para o maior?",
              "visual": "?",
              "options": [
                "1, 2, 3",
                "3, 2, 1",
                "2, 1, 3",
                "1, 3, 2"
              ],
              "answer": "1, 2, 3",
              "explanation": "Do menor para o maior: 1, 2, 3.",
              "skill": "Ordenação"
            },
            {
              "question": "Qual padrão repete sempre a mesma ordem?",
              "visual": "?",
              "options": [
                "A B A B",
                "A B C A",
                "A A B C",
                "C B A B"
              ],
              "answer": "A B A B",
              "explanation": "A B A B repete A e B em ordem.",
              "skill": "Padrões"
            },
            {
              "question": "O que é um padrão?",
              "visual": "🔁",
              "options": [
                "Algo que se repete",
                "Algo quebrado",
                "Algo escondido sempre",
                "Algo sem ordem"
              ],
              "answer": "Algo que se repete",
              "explanation": "Padrão é uma organização que se repete.",
              "skill": "Conceito de padrão"
            }
          ]
        },
        {
          "title": "Algoritmos do Dia",
          "icon": "📋",
          "description": "Passos para resolver tarefas.",
          "questions": [
            {
              "question": "Um algoritmo é...",
              "visual": "📋",
              "options": [
                "Uma lista de passos",
                "Uma fruta",
                "Um animal",
                "Uma cor"
              ],
              "answer": "Uma lista de passos",
              "explanation": "Algoritmo é uma sequência de passos para fazer algo.",
              "skill": "Algoritmo"
            },
            {
              "question": "Qual é uma ordem correta para beber água?",
              "visual": "🥤",
              "options": [
                "Pegar copo, colocar água, beber",
                "Beber, pegar copo, colocar água",
                "Guardar copo, beber, colocar água",
                "Dormir, correr, beber"
              ],
              "answer": "Pegar copo, colocar água, beber",
              "explanation": "Primeiro pegamos o copo, depois colocamos água e bebemos.",
              "skill": "Algoritmo"
            },
            {
              "question": "Para fazer um desenho, qual passo pode vir primeiro?",
              "visual": "🎨",
              "options": [
                "Pegar papel",
                "Guardar o desenho pronto",
                "Apagar tudo",
                "Mostrar antes de fazer"
              ],
              "answer": "Pegar papel",
              "explanation": "Para desenhar, precisamos começar pegando papel ou material.",
              "skill": "Algoritmo"
            },
            {
              "question": "Qual tarefa precisa de passos em ordem?",
              "visual": "👟",
              "options": [
                "Amarrar o tênis",
                "Olhar uma cor",
                "Ver uma nuvem",
                "Ouvir um som"
              ],
              "answer": "Amarrar o tênis",
              "explanation": "Amarrar tênis exige passos em ordem.",
              "skill": "Algoritmo"
            },
            {
              "question": "Se a ordem dos passos estiver errada, o algoritmo pode...",
              "visual": "⚠️",
              "options": [
                "Não funcionar bem",
                "Virar chocolate",
                "Ficar invisível",
                "Cantar sozinho"
              ],
              "answer": "Não funcionar bem",
              "explanation": "Passos fora de ordem podem atrapalhar o resultado.",
              "skill": "Algoritmo"
            }
          ]
        },
        {
          "title": "Caixas de Classificação",
          "icon": "📦",
          "description": "Agrupar por características.",
          "questions": [
            {
              "question": "Qual item pertence ao grupo dos animais?",
              "visual": "🐾",
              "options": [
                "Gato",
                "Mesa",
                "Lápis",
                "Copo"
              ],
              "answer": "Gato",
              "explanation": "Gato é um animal.",
              "skill": "Classificação"
            },
            {
              "question": "Qual item pertence ao grupo das frutas?",
              "visual": "🍎",
              "options": [
                "Banana",
                "Borracha",
                "Cadeira",
                "Tênis"
              ],
              "answer": "Banana",
              "explanation": "Banana é uma fruta.",
              "skill": "Classificação"
            },
            {
              "question": "Qual grupo combina com 🔴 🔵 🟢?",
              "visual": "🔴 🔵 🟢",
              "options": [
                "Cores",
                "Animais",
                "Brinquedos",
                "Números"
              ],
              "answer": "Cores",
              "explanation": "Vermelho, azul e verde são cores.",
              "skill": "Classificação"
            },
            {
              "question": "Qual item NÃO pertence ao grupo?",
              "visual": "🐶 🐱 🐟 ✏️",
              "options": [
                "✏️",
                "🐶",
                "🐱",
                "🐟"
              ],
              "answer": "✏️",
              "explanation": "O lápis não é animal. Os outros são animais.",
              "skill": "Classificação"
            },
            {
              "question": "Classificar é...",
              "visual": "📦",
              "options": [
                "Organizar por semelhança",
                "Misturar tudo",
                "Apagar tudo",
                "Dormir"
              ],
              "answer": "Organizar por semelhança",
              "explanation": "Classificar é agrupar itens parecidos.",
              "skill": "Classificação"
            }
          ]
        },
        {
          "title": "Se... Então...",
          "icon": "🔀",
          "description": "Condições simples.",
          "questions": [
            {
              "question": "Complete: Se chover, então eu levo...",
              "visual": "🌧️",
              "options": [
                "guarda-chuva",
                "sorvete",
                "areia",
                "travesseiro"
              ],
              "answer": "guarda-chuva",
              "explanation": "Se chover, o guarda-chuva ajuda a não se molhar.",
              "skill": "Condicional"
            },
            {
              "question": "Complete: Se estiver com sede, então eu bebo...",
              "visual": "🥤",
              "options": [
                "água",
                "pedra",
                "lápis",
                "sapato"
              ],
              "answer": "água",
              "explanation": "Quando sentimos sede, beber água ajuda.",
              "skill": "Condicional"
            },
            {
              "question": "Se a luz está vermelha no trânsito, devemos...",
              "visual": "🔴",
              "options": [
                "parar",
                "correr",
                "pular",
                "dormir"
              ],
              "answer": "parar",
              "explanation": "A luz vermelha indica parar.",
              "skill": "Condicional"
            },
            {
              "question": "Se a resposta está correta, então o jogo dá...",
              "visual": "✅",
              "options": [
                "ponto",
                "erro",
                "sono",
                "chuva"
              ],
              "answer": "ponto",
              "explanation": "No jogo, respostas corretas dão pontos.",
              "skill": "Condicional"
            },
            {
              "question": "Uma condição usa a ideia de...",
              "visual": "SE",
              "options": [
                "se algo acontecer",
                "sempre bagunçar",
                "nunca decidir",
                "apagar perguntas"
              ],
              "answer": "se algo acontecer",
              "explanation": "Condição significa: se algo acontecer, então fazemos uma ação.",
              "skill": "Condicional"
            }
          ]
        },
        {
          "title": "Mapa das Direções",
          "icon": "🗺️",
          "description": "Direita, esquerda, cima e baixo.",
          "questions": [
            {
              "question": "Para ir até a estrela, qual direção indica subir?",
              "visual": "⬆️ ⭐",
              "options": [
                "Cima",
                "Baixo",
                "Esquerda",
                "Direita"
              ],
              "answer": "Cima",
              "explanation": "A seta para cima indica subir.",
              "skill": "Direções"
            },
            {
              "question": "Qual seta aponta para a direita?",
              "visual": "?",
              "options": [
                "➡️",
                "⬅️",
                "⬆️",
                "⬇️"
              ],
              "answer": "➡️",
              "explanation": "A seta ➡️ aponta para a direita.",
              "skill": "Direções"
            },
            {
              "question": "Qual seta aponta para baixo?",
              "visual": "?",
              "options": [
                "⬇️",
                "⬆️",
                "➡️",
                "⬅️"
              ],
              "answer": "⬇️",
              "explanation": "A seta ⬇️ aponta para baixo.",
              "skill": "Direções"
            },
            {
              "question": "O robô está em A e precisa ir para B à direita. Qual comando usar?",
              "visual": "🤖 A ➡️ B",
              "options": [
                "Direita",
                "Esquerda",
                "Cima",
                "Baixo"
              ],
              "answer": "Direita",
              "explanation": "B está à direita do robô.",
              "skill": "Direções"
            },
            {
              "question": "Qual comando faz o robô voltar uma casa para a esquerda?",
              "visual": "🤖",
              "options": [
                "Esquerda",
                "Direita",
                "Cima",
                "Pular sempre"
              ],
              "answer": "Esquerda",
              "explanation": "Para voltar à esquerda, usamos o comando Esquerda.",
              "skill": "Direções"
            }
          ]
        },
        {
          "title": "Caça ao Erro",
          "icon": "🔎",
          "description": "Depuração e correção de passos.",
          "questions": [
            {
              "question": "Depurar significa...",
              "visual": "🐞",
              "options": [
                "Encontrar e corrigir erros",
                "Guardar brinquedos",
                "Desenhar flores",
                "Comer frutas"
              ],
              "answer": "Encontrar e corrigir erros",
              "explanation": "Depuração é procurar erros e corrigir.",
              "skill": "Depuração"
            },
            {
              "question": "Qual passo está estranho para escovar os dentes?",
              "visual": "1 Pegar escova | 2 Calçar sapato | 3 Escovar",
              "options": [
                "Calçar sapato",
                "Pegar escova",
                "Escovar",
                "Usar água"
              ],
              "answer": "Calçar sapato",
              "explanation": "Calçar sapato não faz parte de escovar os dentes.",
              "skill": "Depuração"
            },
            {
              "question": "Se o robô deveria ir para a direita, mas foi para a esquerda, houve um...",
              "visual": "🤖",
              "options": [
                "erro",
                "lanche",
                "elogio",
                "desenho"
              ],
              "answer": "erro",
              "explanation": "O comando não fez o esperado, então há um erro.",
              "skill": "Depuração"
            },
            {
              "question": "Qual atitude ajuda a corrigir um erro?",
              "visual": "🛠️",
              "options": [
                "Testar novamente",
                "Desistir sempre",
                "Esconder o problema",
                "Apagar tudo sem olhar"
              ],
              "answer": "Testar novamente",
              "explanation": "Testar novamente ajuda a verificar se a correção funcionou.",
              "skill": "Depuração"
            },
            {
              "question": "Quando uma resposta está errada, podemos...",
              "visual": "💡",
              "options": [
                "aprender e tentar de novo",
                "nunca mais tentar",
                "ficar sem estudar",
                "apagar a escola"
              ],
              "answer": "aprender e tentar de novo",
              "explanation": "Errar também ajuda a aprender.",
              "skill": "Depuração"
            }
          ]
        },
        {
          "title": "Quebrando Problemas",
          "icon": "🧱",
          "description": "Decomposição de problemas.",
          "questions": [
            {
              "question": "Decompor um problema é...",
              "visual": "🧱",
              "options": [
                "dividir em partes menores",
                "aumentar a bagunça",
                "fechar os olhos",
                "trocar de assunto"
              ],
              "answer": "dividir em partes menores",
              "explanation": "Decompor ajuda a resolver uma parte de cada vez.",
              "skill": "Decomposição"
            },
            {
              "question": "Para arrumar a mochila, qual parte podemos fazer primeiro?",
              "visual": "🎒",
              "options": [
                "Separar os livros",
                "Jogar tudo fora",
                "Dormir",
                "Esconder a mochila"
              ],
              "answer": "Separar os livros",
              "explanation": "Separar os livros é uma parte da tarefa.",
              "skill": "Decomposição"
            },
            {
              "question": "Qual tarefa pode ser dividida em etapas?",
              "visual": "🍰",
              "options": [
                "Fazer um bolo",
                "Ver uma cor",
                "Ouvir um som",
                "Piscar"
              ],
              "answer": "Fazer um bolo",
              "explanation": "Fazer bolo envolve várias etapas.",
              "skill": "Decomposição"
            },
            {
              "question": "Para resolver uma conta com história, podemos primeiro...",
              "visual": "📘",
              "options": [
                "entender o que o problema pede",
                "chutar qualquer número",
                "fechar o caderno",
                "trocar os nomes"
              ],
              "answer": "entender o que o problema pede",
              "explanation": "Entender o pedido é uma parte importante da resolução.",
              "skill": "Decomposição"
            },
            {
              "question": "Qual opção mostra partes de uma festa?",
              "visual": "🎉",
              "options": [
                "convites, bolo, música",
                "pedra, chuva, sono",
                "só correr",
                "nada"
              ],
              "answer": "convites, bolo, música",
              "explanation": "Uma festa pode ser organizada em partes como convites, bolo e música.",
              "skill": "Decomposição"
            }
          ]
        },
        {
          "title": "Loops Divertidos",
          "icon": "🔁",
          "description": "Repetição de comandos.",
          "questions": [
            {
              "question": "Loop significa...",
              "visual": "🔁",
              "options": [
                "repetição",
                "parada total",
                "animal",
                "cor"
              ],
              "answer": "repetição",
              "explanation": "Loop é quando algo se repete.",
              "skill": "Loops"
            },
            {
              "question": "Se o comando é 'bata palmas 3 vezes', o que se repete?",
              "visual": "👏👏👏",
              "options": [
                "bater palmas",
                "dormir",
                "beber água",
                "abrir porta"
              ],
              "answer": "bater palmas",
              "explanation": "A ação de bater palmas é repetida 3 vezes.",
              "skill": "Loops"
            },
            {
              "question": "Qual situação tem repetição?",
              "visual": "🔁",
              "options": [
                "Pular 5 vezes",
                "Pegar um lápis uma vez",
                "Abrir a porta uma vez",
                "Dizer oi uma vez"
              ],
              "answer": "Pular 5 vezes",
              "explanation": "Pular 5 vezes repete a ação de pular.",
              "skill": "Loops"
            },
            {
              "question": "Complete: Repita 2 vezes: ⭐. Resultado:",
              "visual": "Repita ⭐ 2x",
              "options": [
                "⭐⭐",
                "⭐",
                "⭐⭐⭐",
                "🌙⭐"
              ],
              "answer": "⭐⭐",
              "explanation": "Repetir estrela 2 vezes gera duas estrelas.",
              "skill": "Loops"
            },
            {
              "question": "Por que usamos repetição?",
              "visual": "🔁",
              "options": [
                "Para não escrever o mesmo passo muitas vezes",
                "Para apagar tudo",
                "Para errar sempre",
                "Para esconder comandos"
              ],
              "answer": "Para não escrever o mesmo passo muitas vezes",
              "explanation": "A repetição facilita quando uma ação acontece várias vezes.",
              "skill": "Loops"
            }
          ]
        },
        {
          "title": "Mestre da Lógica",
          "icon": "🏆",
          "description": "Desafios mistos de pensamento computacional.",
          "questions": [
            {
              "question": "Qual comando leva o robô até a maçã?",
              "visual": "🤖 ➡️ 🍎",
              "options": [
                "Direita",
                "Esquerda",
                "Cima",
                "Baixo"
              ],
              "answer": "Direita",
              "explanation": "A maçã está à direita do robô.",
              "skill": "Direções"
            },
            {
              "question": "Qual é a melhor forma de resolver um problema grande?",
              "visual": "🧩",
              "options": [
                "Dividir em partes",
                "Chutar",
                "Ignorar",
                "Misturar tudo"
              ],
              "answer": "Dividir em partes",
              "explanation": "Dividir em partes menores ajuda a resolver melhor.",
              "skill": "Decomposição"
            },
            {
              "question": "Qual opção mostra algoritmo?",
              "visual": "📋",
              "options": [
                "1 pegar copo, 2 colocar água, 3 beber",
                "água copo céu",
                "banana azul correr",
                "sem ordem"
              ],
              "answer": "1 pegar copo, 2 colocar água, 3 beber",
              "explanation": "Essa opção tem passos em ordem.",
              "skill": "Algoritmo"
            },
            {
              "question": "Qual item não pertence ao grupo: vermelho, azul, verde, cachorro?",
              "visual": "🔴 🔵 🟢 🐶",
              "options": [
                "cachorro",
                "vermelho",
                "azul",
                "verde"
              ],
              "answer": "cachorro",
              "explanation": "Cachorro é animal; os outros são cores.",
              "skill": "Classificação"
            },
            {
              "question": "Se errou, o melhor é...",
              "visual": "💡",
              "options": [
                "testar, corrigir e tentar novamente",
                "desistir",
                "apagar sem pensar",
                "culpar o robô"
              ],
              "answer": "testar, corrigir e tentar novamente",
              "explanation": "Testar e corrigir é uma atitude importante em lógica e programação.",
              "skill": "Depuração"
            }
          ]
        }
      ]
    }
  ]
};
