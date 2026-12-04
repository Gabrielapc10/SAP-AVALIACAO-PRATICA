CREATE DATABASE db_clinica_veterinaria;

USE db_clinica_veterinaria;


CREATE TABLE tb_tutores(
    id_tutor INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(60),
    cpf VARCHAR(11),
    telefone VARCHAR(15),
    email VARCHAR(50),
    senha VARCHAR(50)
);

CREATE TABLE tb_pets(
    id_pet INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(40),
    especie VARCHAR(50),
    raca VARCHAR(50),
    idade INT,
    id_tutor INT,
    FOREIGN KEY (id_tutor) REFERENCES tb_tutores(id_tutor)
);


CREATE TABLE tb_agendamentos(
    id_agendamento INT PRIMARY KEY AUTO_INCREMENT,
    data_agendamento DATE,
    horario TIME,
    motivo VARCHAR(50),
    id_pet INT,
    FOREIGN KEY (id_pet) REFERENCES tb_pets(id_pet)
);

INSERT INTO tb_tutores(nome, cpf, telefone, email, senha)
VALUES
    ("Salsicha", "11122233344", "27999991111", "Sal@gmail.com", "15687"),
    ("Magali", "22233344455", "27999992222", "mag@gmail.com", "Jiminshi"),
    ("Jon Arbuckle", "33344455566", "27999993333", "jon@gmail.com", "imbatman");

INSERT INTO tb_pets(nome, especie, raca, idade, id_tutor)
VALUES
    ("Scooby-Doo", "Cachorro", "Dogue Alemão", 7, 1),
    ("Mingau", "Gato", "Branco", 4, 2),
    ("Garfield", "Gato", "Laranja", 5, 3);

INSERT INTO tb_agendamentos(data_agendamento, horario, motivo, id_pet)
VALUES
    ("2026-12-10", "09:00:00", "Consulta de rotina", 1),
    ("2026-12-11", "10:30:00", "Vacinação", 2),
    ("2026-12-12", "14:00:00", "Exame veterinário", 3);
