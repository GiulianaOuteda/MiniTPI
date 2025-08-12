document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formticket");

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const nombre = document.getElementById("nombre").value;
        const descripcion = document.getElementById("descripcion").value;

        try {
            // Envío los datos al backend
            const response = await fetch("http://localhost:3000/tickets", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nombre, descripcion })
            });

            if (!response.ok) {
                throw new Error("Error al registrar el ticket");
            }

            const data = await response.json();
            console.log("Ticket registrado:", data);
            alert("Ticket registrado correctamente");

            form.reset(); 
        } catch (error) {
            console.error("Error:", error);
            alert("Hubo un problema al registrar el ticket");
        }
    });
});