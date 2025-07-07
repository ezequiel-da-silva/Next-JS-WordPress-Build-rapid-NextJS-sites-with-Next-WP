import {v4 as uuid} from 'uuid';

export const cleanAndTransformBlocks = (blocksJSON) => {
    // Clona o objeto de blocos para evitar mutações
    const blocks = JSON.parse(JSON.stringify(blocksJSON));

    // Função recursiva para atribuir IDs únicos aos blocos
    const assignIds = (b) => {
        b.forEach((block) => {
            // Atribui ID único usando uuid
            block.id = uuid();
            // Verifica e processa blocos internos recursivamente
            if (block.innerBlocks?.length) {
                assignIds(block.innerBlocks);
            }
        });
    }

    // Inicia o processo de atribuição de IDs
    assignIds(blocks);

    return blocks;
}