
document.addEventListener("DOMContentLoaded", function () {

    // GRÁFICO DE DESEMPENHO

    const canvas = document.getElementById("graficoDesempenho");

    if (canvas && typeof Chart !== "undefined") {

        new Chart(canvas, {

            type: "line",

            data: {

                labels: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"],

                datasets: [{

                    label: "Desempenho",

                    data: [38, 55, 82, 59, 74, 68, 92],

                    borderColor: "#b58aff",

                    backgroundColor: "rgba(181, 138, 255, 0.15)",

                    borderWidth: 3,

                    tension: 0.4,

                    fill: true,

                    pointBackgroundColor: "#d5baff",

                    pointBorderColor: "#ffffff",

                    pointRadius: 5

                }]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                plugins: {

                    legend: {
                        display: false
                    }

                },

                scales: {

                    y: {

                        min: 0,

                        max: 100,

                        ticks: {
                            color: "#c1b4d8",
                            callback: value => value + "%"
                        },

                        grid: {
                            color: "rgba(255,255,255,0.07)"
                        }

                    },

                    x: {

                        ticks: {
                            color: "#c1b4d8"
                        },

                        grid: {
                            color: "rgba(255,255,255,0.04)"
                        }

                    }

                }

            }

        });

    }


    // MENU LATERAL PARA CELULAR

    const menuToggle = document.getElementById("menuToggle");

    const sidebar = document.getElementById("sidebar");

    menuToggle.addEventListener("click", function () {

        sidebar.classList.toggle("open");

    });


    // ATIVIDADES CONCLUÍDAS

    const buttons = document.querySelectorAll(".complete-btn");

    const completedCount = document.getElementById("completedCount");

    const activityCount = document.getElementById("activityCount");

    let completed = 12;

    buttons.forEach(button => {

        button.addEventListener("click", function () {

            if (this.disabled) return;

            this.textContent = "✓ Concluído";

            this.disabled = true;

            const activity = this.closest(".activity-item");

            activity.style.opacity = "0.65";

            completed++;

            completedCount.textContent = completed;

            const pending = document.querySelectorAll(
                ".complete-btn:not(:disabled)"
            ).length;

            activityCount.textContent =
                pending + (pending === 1 ? " pendente" : " pendentes");

            if (pending === 0) {

                activityCount.textContent = "Todas concluídas!";

            }

        });

    });


    // CONTINUAR ESTUDANDO

    document.getElementById("continueButton").addEventListener("click", function () {

        const pending = document.querySelector(
            ".complete-btn:not(:disabled)"
        );

        if (pending) {

            pending.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            pending.focus();

        } else {

            alert("Parabéns! Você concluiu todas as atividades!");

        }

    });


    // NOTIFICAÇÕES

    document.getElementById("notification").addEventListener("click", function () {

        alert("Você está em dia com seus estudos! Continue assim.");

    });


    // MENU ATIVO

    document.querySelectorAll(".menu-item").forEach(link => {

        link.addEventListener("click", function () {

            document.querySelectorAll(".menu-item").forEach(item => {

                item.classList.remove("active");

            });

            this.classList.add("active");

            if (window.innerWidth <= 750) {
                sidebar.classList.remove("open");
            }

        });

    });

});
