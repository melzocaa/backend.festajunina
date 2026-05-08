const errorHandler = (err, req, res, next) => {
    console.error(`Erro detectado: ${err.message}`);
    res.status(500).json({
        sucesso: false,
        mensagem: "ocorreu um erro interno no servidor.",
        detalhe:err.message
    });
};

module.exports = errorHandler;