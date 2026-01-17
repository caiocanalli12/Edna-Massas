export const products = [
    {
        id: 'lasanha',
        name: 'Lasanha',
        description: 'Camadas deliciosas de massa fresca e recheio cremoso.',
        image: 'lasanha',
        basePrice: 50,
        unit: 'kg',
        category: 'massas',
        options: [
            { id: 'weight', label: 'Quantidade', type: 'number', min: 1, max: 9, suffix: 'kg' },
            {
                id: 'filling',
                label: 'Recheio',
                type: 'selection',
                choices: [
                    // Base R$ 50
                    { id: 'presunto_queijo', label: 'Presunto e Queijo', priceMod: 0 },
                    { id: 'frango_catupiry', label: 'Frango com Catupiry', priceMod: 0 },
                    { id: 'quatro_queijos', label: 'Quatro Queijos', priceMod: 0 },

                    // R$ 60 (+10)
                    { id: 'nozes_queijo', label: 'Nozes com Queijo', priceMod: 10 },
                    { id: 'gorgonzola', label: 'Gorgonzola', priceMod: 10 },
                    { id: 'cabotia_gorgonzola', label: 'Cabotiá com Gorgonzola', priceMod: 10 },
                    { id: 'ricota_espinafre', label: 'Ricota com Espinafre', priceMod: 10 },
                    { id: 'ricota_tomate_seco', label: 'Ricota com Tomate Seco', priceMod: 10 },
                    { id: 'ricota_queijo', label: 'Ricota com Queijo', priceMod: 10 },
                    { id: 'rucula_tomate_seco', label: 'Rúcula com Tomate Seco', priceMod: 10 },

                    // R$ 75 (+25)
                    { id: 'mussarela_bufala', label: 'Mussarela de Búfala', priceMod: 25 }, // Assuming plain or generic bufala request implies high tier
                    { id: 'mussarela_bufala_limao', label: 'Mussarela Búfala c/ Limão', priceMod: 25 },
                    { id: 'mussarela_bufala_pesto', label: 'Mussarela Búfala c/ Pesto', priceMod: 25 },
                    { id: 'queijos_damasco', label: 'Queijos e Damasco', priceMod: 25 },
                ]
            },
            {
                id: 'sauce',
                label: 'Molho',
                type: 'selection',
                choices: [
                    { id: 'branco', label: 'Branco', color: '#f5f5dc' },
                    { id: 'vermelho', label: 'Vermelho', color: '#b22222' },
                    { id: 'rose', label: 'Rosé', color: '#ffb7b2' },
                    { id: 'pesto', label: 'Pesto', color: '#2e8b57' }
                ]
            }
        ]
    },
    {
        id: 'rondelli',
        name: 'Rondelli',
        description: 'Massa enrolada com recheios suculentos.',
        basePrice: 50,
        unit: 'kg',
        category: 'massas',
        options: [
            { id: 'weight', label: 'Quantidade', type: 'number', min: 1, max: 9, suffix: 'kg' },
            {
                id: 'filling',
                label: 'Recheio',
                type: 'selection',
                choices: [
                    // Base R$ 50
                    { id: 'presunto_queijo', label: 'Presunto e Queijo', priceMod: 0 },
                    { id: 'frango_catupiry', label: 'Frango com Catupiry', priceMod: 0 },
                    { id: 'quatro_queijos', label: 'Quatro Queijos', priceMod: 0 },

                    // R$ 60 (+10)
                    { id: 'nozes_queijo', label: 'Nozes com Queijo', priceMod: 10 },
                    { id: 'gorgonzola', label: 'Gorgonzola', priceMod: 10 },
                    { id: 'cabotia_gorgonzola', label: 'Cabotiá com Gorgonzola', priceMod: 10 },
                    { id: 'ricota_espinafre', label: 'Ricota com Espinafre', priceMod: 10 },
                    { id: 'ricota_tomate_seco', label: 'Ricota com Tomate Seco', priceMod: 10 },
                    { id: 'ricota_queijo', label: 'Ricota com Queijo', priceMod: 10 },
                    { id: 'rucula_tomate_seco', label: 'Rúcula com Tomate Seco', priceMod: 10 },

                    // R$ 75 (+25)
                    { id: 'mussarela_bufala', label: 'Mussarela de Búfala', priceMod: 25 },
                    { id: 'mussarela_bufala_limao', label: 'Mussarela Búfala c/ Limão', priceMod: 25 },
                    { id: 'mussarela_bufala_pesto', label: 'Mussarela Búfala c/ Pesto', priceMod: 25 },
                    { id: 'queijos_damasco', label: 'Queijos e Damasco', priceMod: 25 },
                ]
            },
            {
                id: 'sauce',
                label: 'Molho',
                type: 'selection',
                choices: [
                    { id: 'branco', label: 'Branco', color: '#f5f5dc' },
                    { id: 'vermelho', label: 'Vermelho', color: '#b22222' },
                    { id: 'rose', label: 'Rosé', color: '#ffb7b2' },
                    { id: 'pesto', label: 'Pesto', color: '#2e8b57' }
                ]
            }
        ]
    },
    {
        id: 'canelonni',
        name: 'Canelonni',
        description: 'Rolinhos de massa recheada cobertos de molho.',
        basePrice: 50,
        unit: 'kg',
        category: 'massas',
        options: [
            { id: 'weight', label: 'Quantidade', type: 'number', min: 1, max: 9, suffix: 'kg' },
            {
                id: 'filling',
                label: 'Recheio',
                type: 'selection',
                choices: [
                    // Base R$ 50
                    { id: 'presunto_queijo', label: 'Presunto e Queijo', priceMod: 0 },
                    { id: 'frango_catupiry', label: 'Frango com Catupiry', priceMod: 0 },
                    { id: 'quatro_queijos', label: 'Quatro Queijos', priceMod: 0 },

                    // R$ 60 (+10)
                    { id: 'nozes_queijo', label: 'Nozes com Queijo', priceMod: 10 },
                    { id: 'gorgonzola', label: 'Gorgonzola', priceMod: 10 },
                    { id: 'cabotia_gorgonzola', label: 'Cabotiá com Gorgonzola', priceMod: 10 },
                    { id: 'ricota_espinafre', label: 'Ricota com Espinafre', priceMod: 10 },
                    { id: 'ricota_tomate_seco', label: 'Ricota com Tomate Seco', priceMod: 10 },
                    { id: 'ricota_queijo', label: 'Ricota com Queijo', priceMod: 10 },
                    { id: 'rucula_tomate_seco', label: 'Rúcula com Tomate Seco', priceMod: 10 },

                    // R$ 75 (+25)
                    { id: 'mussarela_bufala', label: 'Mussarela de Búfala', priceMod: 25 },
                    { id: 'mussarela_bufala_limao', label: 'Mussarela Búfala c/ Limão', priceMod: 25 },
                    { id: 'mussarela_bufala_pesto', label: 'Mussarela Búfala c/ Pesto', priceMod: 25 },
                    { id: 'queijos_damasco', label: 'Queijos e Damasco', priceMod: 25 },
                ]
            },
            {
                id: 'sauce',
                label: 'Molho',
                type: 'selection',
                choices: [
                    { id: 'branco', label: 'Branco', color: '#f5f5dc' },
                    { id: 'vermelho', label: 'Vermelho', color: '#b22222' },
                    { id: 'rose', label: 'Rosé', color: '#ffb7b2' },
                    { id: 'pesto', label: 'Pesto', color: '#2e8b57' }
                ]
            }
        ]
    },
    {
        id: 'sofiatelli',
        name: 'Sofiatelli',
        description: 'Pequenas trouxinhas de massa recheada.',
        basePrice: 50,
        unit: 'kg',
        category: 'massas',
        options: [
            { id: 'weight', label: 'Quantidade', type: 'number', min: 1, max: 9, suffix: 'kg' },
            {
                id: 'filling',
                label: 'Recheio',
                type: 'selection',
                choices: [
                    // Base R$ 50
                    { id: 'presunto_queijo', label: 'Presunto e Queijo', priceMod: 0 },
                    { id: 'frango_catupiry', label: 'Frango com Catupiry', priceMod: 0 },
                    { id: 'quatro_queijos', label: 'Quatro Queijos', priceMod: 0 },

                    // R$ 60 (+10)
                    { id: 'nozes_queijo', label: 'Nozes com Queijo', priceMod: 10 },
                    { id: 'gorgonzola', label: 'Gorgonzola', priceMod: 10 },
                    { id: 'cabotia_gorgonzola', label: 'Cabotiá com Gorgonzola', priceMod: 10 },
                    { id: 'ricota_espinafre', label: 'Ricota com Espinafre', priceMod: 10 },
                    { id: 'ricota_tomate_seco', label: 'Ricota com Tomate Seco', priceMod: 10 },
                    { id: 'ricota_queijo', label: 'Ricota com Queijo', priceMod: 10 },
                    { id: 'rucula_tomate_seco', label: 'Rúcula com Tomate Seco', priceMod: 10 },

                    // R$ 75 (+25)
                    { id: 'mussarela_bufala', label: 'Mussarela de Búfala', priceMod: 25 },
                    { id: 'mussarela_bufala_limao', label: 'Mussarela Búfala c/ Limão', priceMod: 25 },
                    { id: 'mussarela_bufala_pesto', label: 'Mussarela Búfala c/ Pesto', priceMod: 25 },
                    { id: 'queijos_damasco', label: 'Queijos e Damasco', priceMod: 25 },
                ]
            },
            {
                id: 'sauce',
                label: 'Molho',
                type: 'selection',
                choices: [
                    { id: 'branco', label: 'Branco', color: '#f5f5dc' },
                    { id: 'vermelho', label: 'Vermelho', color: '#b22222' },
                    { id: 'rose', label: 'Rosé', color: '#ffb7b2' },
                    { id: 'pesto', label: 'Pesto', color: '#2e8b57' }
                ]
            }
        ]
    },
    {
        id: 'nhoque',
        name: 'Nhoque',
        description: 'O clássico italiano, macio e delicioso.',
        basePrice: 40,
        unit: 'kg',
        category: 'massas',
        options: [
            { id: 'weight', label: 'Quantidade', type: 'number', min: 1, max: 9, suffix: 'kg' },
            {
                id: 'type',
                label: 'Tipo',
                type: 'selection',
                choices: [
                    { id: 'tradicional', label: 'Tradicional', priceMod: 0 },
                    { id: 'recheado', label: 'Recheado', priceMod: 10 }
                ]
            },
            {
                id: 'dough',
                label: 'Massa',
                type: 'selection',
                choices: [
                    { id: 'batata', label: 'Batata', priceMod: 0 },
                    { id: 'batata_doce_roxa', label: 'Batata Doce Roxa', priceMod: 10 }
                ],
                hiddenIf: (selections) => selections.type === 'recheado'
            },
            {
                id: 'sauce',
                label: 'Molho',
                type: 'selection',
                choices: [
                    { id: 'branco', label: 'Branco', color: '#f5f5dc' },
                    { id: 'vermelho', label: 'Vermelho', color: '#b22222' },
                    { id: 'rose', label: 'Rosé', color: '#ffb7b2' },
                    { id: 'pesto', label: 'Pesto', color: '#2e8b57' }
                ]
            }
        ]
    },
    {
        id: 'torta_nozes',
        name: 'Torta de Nozes',
        description: 'Sobremesa fina e crocante.',
        basePrice: 180,
        unit: 'und',
        category: 'sobremesas',
        options: [
            { id: 'quantity', label: 'Quantidade', type: 'number', min: 1, max: 5, suffix: 'und' }
        ]
    }
];

export const calculatePrice = (product, selections) => {
    let finalPrice = product.basePrice;
    let multiplier = 1;

    product.options.forEach(opt => {
        const selectedValue = selections[opt.id];

        if (opt.id === 'weight' || opt.id === 'quantity') {
            multiplier = selectedValue || 1;
        }

        if (opt.type === 'selection' && selectedValue) {
            const choice = opt.choices.find(c => c.id === selectedValue);
            if (choice && choice.priceMod) {
                finalPrice += choice.priceMod;
            }
        }
    });

    return finalPrice * multiplier;
};
