DROP DATABASE IF EXISTS locadora;
CREATE DATABASE locadora;

USE locadora;

CREATE TABLE usuarios (
    id INT NOT NULL PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL, 
    cpf VARCHAR(14) NOT NULL UNIQUE,
    email VARCHAR(80) NOT NULL UNIQUE,
    senha VARCHAR(20) NOT NULL
);
 
 CREATE TABLE filmes (
    id INT NOT NULL PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(30) NOT NULL  UNIQUE,
    idioma VARCHAR(20) NOT NULL,
    quantidade INT NOT NULL
);

CREATE TABLE locacoes (
    id INT NOT NULL PRIMARY KEY AUTO_INCREMENT,
    data_locacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP, 
    data_devolucao TIMESTAMP NULL,
    id_filme INT,
    id_usuario INT,
    CONSTRAINT fk_filmes_locacoes FOREIGN KEY (id_filme) REFERENCES filmes(id),
    CONSTRAINT fk_usuarios_locacoes FOREIGN KEY (id_usuario) REFERENCES usuarios(id)    
);

INSERT INTO usuarios VALUES 
(DEFAULT, "Fulano da silva", "123.456.789.00", "fulano@email.com", "1234"),
(DEFAULT, "Beltrano da silva", "456.789.901.00", "beltrano@email.com", "4567");

INSERT INTO filmes VALUES
(DEFAULT, "Matrix", "Potrtugues", 3),
(DEFAULT, "It", "Ingles", 2);

INSERT INTO locacoes VALUES
(DEFAULT, DEFAULT, NULL, 2, 1);

INSERT INTO locacoes (id_usuario, id_filme) VALUES
(2, 1);

