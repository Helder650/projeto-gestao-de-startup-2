function getContents() {

    return JSON.parse(
        localStorage.getItem("logictech_contents")
    ) || [];

}

function saveContents(contents) {

    localStorage.setItem(
        "logictech_contents",
        JSON.stringify(contents)
    );

}

function addContent() {

    const titulo =
        document.getElementById("titulo").value;

    const materia =
        document.getElementById("materia").value;

    const ano =
        document.getElementById("ano").value;

    const descricao =
        document.getElementById("descricao").value;

    const visualizar =
        document.getElementById("visualizar").value;

    const download =
        document.getElementById("download").value;

    if (
        !titulo ||
        !materia ||
        !ano
    ) {
        alert("Preencha os campos obrigatórios.");
        return;
    }

    const contents = getContents();

    contents.push({
        titulo,
        materia,
        ano,
        descricao,
        visualizar,
        download
    });

    saveContents(contents);

    document.getElementById("titulo").value = "";
    document.getElementById("materia").value = "";
    document.getElementById("ano").value = "";
    document.getElementById("descricao").value = "";
    document.getElementById("visualizar").value = "";
    document.getElementById("download").value = "";

    renderAdminContents();

    alert("Conteúdo adicionado!");

}

function renderAdminContents() {

    const contents =
        getContents();

    const container =
        document.getElementById(
            "adminContents"
        );

    container.innerHTML = "";

    contents.forEach((item, index) => {

        container.innerHTML += `

      <div class="card">

        <h3>${item.titulo}</h3>

        <p>
          <strong>Matéria:</strong>
          ${item.materia}
        </p>

        <p>
          <strong>Ano:</strong>
          ${item.ano}
        </p>

      </div>

    `;

    });

}

renderAdminContents();