const allRawData = [
  {
    "summary": {
        "identified_foods": [
            {
                "food_name": "matzo ball soup",
                "portion_type": "cup",
                "portion_quantity": 1,
                "gram_weight": 240,
                "ingredients": [
                    {
                        "ingredient_name": "matzo ball",
                        "portion_type": "piece",
                        "portion_quantity": 1,
                        "gram_weight": 120
                    },
                    {
                        "ingredient_name": "chicken broth",
                        "portion_type": "cup",
                        "portion_quantity": 1,
                        "gram_weight": 240
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "dumpling soup",
                        "portion_quantity": 1,
                        "portion_type": "cup",
                        "gram_weight": 250,
                        "usda_food_name": "Soup, chicken broth, canned, prepared with equal volume water",
                        "ingredients": [
                            {
                                "ingredient_name": "dumpling",
                                "portion_type": "piece",
                                "portion_quantity": 1,
                                "gram_weight": 100,
                                "usda_food_name": "Dumpling, cooked"
                            },
                            {
                                "ingredient_name": "broth",
                                "portion_type": "cup",
                                "portion_quantity": 1,
                                "gram_weight": 150,
                                "usda_food_name": "Soup, chicken broth, canned, prepared with equal volume water"
                            }
                        ]
                    },
                    {
                        "food_name": "gnocchi soup",
                        "portion_quantity": 1,
                        "portion_type": "cup",
                        "gram_weight": 260,
                        "usda_food_name": "Soup, vegetable broth, canned, prepared with equal volume water",
                        "ingredients": [
                            {
                                "ingredient_name": "gnocchi",
                                "portion_type": "cup",
                                "portion_quantity": 0.5,
                                "gram_weight": 120,
                                "usda_food_name": "Gnocchi, cooked"
                            },
                            {
                                "ingredient_name": "broth",
                                "portion_type": "cup",
                                "portion_quantity": 1,
                                "gram_weight": 140,
                                "usda_food_name": "Soup, vegetable broth, canned, prepared with equal volume water"
                            }
                        ]
                    },
                    {
                        "food_name": "matzo ball in chicken broth",
                        "portion_quantity": 1,
                        "portion_type": "cup",
                        "gram_weight": 270,
                        "usda_food_name": "Soup, chicken broth, canned, prepared with equal volume water",
                        "ingredients": [
                            {
                                "ingredient_name": "matzo ball",
                                "portion_type": "piece",
                                "portion_quantity": 1,
                                "gram_weight": 120,
                                "usda_food_name": "Matzo ball"
                            },
                            {
                                "ingredient_name": "chicken broth",
                                "portion_type": "cup",
                                "portion_quantity": 1,
                                "gram_weight": 150,
                                "usda_food_name": "Soup, chicken broth, canned, prepared with equal volume water"
                            }
                        ]
                    },
                    {
                        "food_name": "dumpling in beef broth",
                        "portion_quantity": 1,
                        "portion_type": "cup",
                        "gram_weight": 280,
                        "usda_food_name": "Soup, beef broth, canned, prepared with equal volume water",
                        "ingredients": [
                            {
                                "ingredient_name": "dumpling",
                                "portion_type": "piece",
                                "portion_quantity": 1,
                                "gram_weight": 110,
                                "usda_food_name": "Dumpling, cooked"
                            },
                            {
                                "ingredient_name": "beef broth",
                                "portion_type": "cup",
                                "portion_quantity": 1,
                                "gram_weight": 170,
                                "usda_food_name": "Soup, beef broth, canned, prepared with equal volume water"
                            }
                        ]
                    },
                    {
                        "food_name": "potato dumpling soup",
                        "portion_quantity": 1,
                        "portion_type": "cup",
                        "gram_weight": 265,
                        "usda_food_name": "Soup, vegetable broth, canned, prepared with equal volume water",
                        "ingredients": [
                            {
                                "ingredient_name": "potato dumpling",
                                "portion_type": "piece",
                                "portion_quantity": 1,
                                "gram_weight": 115,
                                "usda_food_name": "Potato dumpling, cooked"
                            },
                            {
                                "ingredient_name": "vegetable broth",
                                "portion_type": "cup",
                                "portion_quantity": 1,
                                "gram_weight": 150,
                                "usda_food_name": "Soup, vegetable broth, canned, prepared with equal volume water"
                            }
                        ]
                    }
                ]
            }
        ],
        "matched_entries": {
            "matzo ball soup": {
                "db_matched_item": "MATZO BALL SOUP, MATZO BALL",
                "database": "branded",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 1.968,
                        "per_100_gram": 0.82
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 6.864,
                        "per_100_gram": 2.86
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 48.0,
                        "per_100_gram": 20.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 1.968,
                        "per_100_gram": 0.82
                    }
                },
                "micro_nutrients": {
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 0.984,
                        "per_100_gram": 0.41
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 0.96,
                        "per_100_gram": 0.4
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 31.2,
                        "per_100_gram": 13.0
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 0.696,
                        "per_100_gram": 0.29
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 112.8,
                        "per_100_gram": 47.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 597.6,
                        "per_100_gram": 249.0
                    },
                    "Vitamin D (D2 + D3), International Units": {
                        "unit": "IU",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 33.6,
                        "per_100_gram": 14.0
                    },
                    "Fatty acids, total trans": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    }
                },
                "ingredients": "CHICKEN BROTH (WATER, CHICKEN STOCK CONCENTRATE [CHICKEN, NATURAL FLAVOR, SALT, CHICKEN FAT], MATZO BALLS (EGG, MATZO MEAL [FLOUR, WATER], EXTRA VIRGIN OLIVE OIL, SALT, CREAM OF TARTAR, BLACK PEPPER), ONIONS CELERY, CARROT, DILL, SALT.",
                "nutrition_generation_time": null
            }
        },
        "nutrition_summary": {
            "macro_nutrients": {
                "Fat": {
                    "unit": "g",
                    "amount": 1.968
                },
                "Carbohydrate": {
                    "unit": "g",
                    "amount": 6.864
                },
                "calories": {
                    "unit": "kcal",
                    "amount": 48.0
                },
                "Protein": {
                    "unit": "g",
                    "amount": 1.968
                }
            },
            "micro_nutrients": {
                "Total Sugars": {
                    "unit": "g",
                    "amount": 0.984
                },
                "Fiber, total dietary": {
                    "unit": "g",
                    "amount": 0.96
                },
                "Calcium, Ca": {
                    "unit": "mg",
                    "amount": 31.2
                },
                "Iron, Fe": {
                    "unit": "mg",
                    "amount": 0.696
                },
                "Potassium, K": {
                    "unit": "mg",
                    "amount": 112.8
                },
                "Sodium, Na": {
                    "unit": "mg",
                    "amount": 597.6
                },
                "Vitamin D (D2 + D3), International Units": {
                    "unit": "IU",
                    "amount": 0.0
                },
                "Cholesterol": {
                    "unit": "mg",
                    "amount": 33.6
                },
                "Fatty acids, total trans": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Fatty acids, total saturated": {
                    "unit": "g",
                    "amount": 0.0
                }
            }
        }
    },
    "image_processing_time": 11.021155692998946,
    "search_time": 1.1825593939993269,
    "summary_time": 0.00036634099888033234
},
{
    "summary": {
        "identified_foods": [
            {
                "food_name": "beer battered fish",
                "portion_type": "piece",
                "portion_quantity": 3,
                "gram_weight": 300,
                "usda_food_name": "Fish, mixed species, fried, battered or breaded",
                "ingredients": [
                    {
                        "ingredient_name": "fish fillet",
                        "portion_type": "piece",
                        "portion_quantity": 3,
                        "gram_weight": 300,
                        "usda_food_name": "Fish, cod, raw"
                    },
                    {
                        "ingredient_name": "batter",
                        "portion_type": "gram",
                        "portion_quantity": 100,
                        "gram_weight": 100
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "tempura fish",
                        "portion_quantity": 3,
                        "portion_type": "piece",
                        "gram_weight": 300,
                        "usda_food_name": "Fish, mixed species, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "fish",
                                "portion_type": "gram",
                                "portion_quantity": 200,
                                "gram_weight": 200,
                                "usda_food_name": "Fish, mixed species, raw"
                            },
                            {
                                "ingredient_name": "tempura batter",
                                "portion_type": "gram",
                                "portion_quantity": 100,
                                "gram_weight": 100
                            }
                        ]
                    },
                    {
                        "food_name": "fried cod",
                        "portion_quantity": 3,
                        "portion_type": "piece",
                        "gram_weight": 320,
                        "usda_food_name": "Fish, cod, Atlantic, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "cod fish",
                                "portion_type": "gram",
                                "portion_quantity": 220,
                                "gram_weight": 220,
                                "usda_food_name": "Fish, cod, Atlantic, raw"
                            },
                            {
                                "ingredient_name": "fried batter",
                                "portion_type": "gram",
                                "portion_quantity": 100,
                                "gram_weight": 100
                            }
                        ]
                    },
                    {
                        "food_name": "fried haddock",
                        "portion_quantity": 3,
                        "portion_type": "piece",
                        "gram_weight": 310,
                        "usda_food_name": "Fish, haddock, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "haddock fish",
                                "portion_type": "gram",
                                "portion_quantity": 210,
                                "gram_weight": 210,
                                "usda_food_name": "Fish, haddock, raw"
                            },
                            {
                                "ingredient_name": "fried batter",
                                "portion_type": "gram",
                                "portion_quantity": 100,
                                "gram_weight": 100
                            }
                        ]
                    },
                    {
                        "food_name": "fried catfish",
                        "portion_quantity": 3,
                        "portion_type": "piece",
                        "gram_weight": 300,
                        "usda_food_name": "Fish, catfish, channel, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "catfish",
                                "portion_type": "gram",
                                "portion_quantity": 200,
                                "gram_weight": 200,
                                "usda_food_name": "Fish, catfish, channel, raw"
                            },
                            {
                                "ingredient_name": "fried batter",
                                "portion_type": "gram",
                                "portion_quantity": 100,
                                "gram_weight": 100
                            }
                        ]
                    },
                    {
                        "food_name": "fried pollock",
                        "portion_quantity": 3,
                        "portion_type": "piece",
                        "gram_weight": 310,
                        "usda_food_name": "Fish, pollock, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "pollock fish",
                                "portion_type": "gram",
                                "portion_quantity": 210,
                                "gram_weight": 210,
                                "usda_food_name": "Fish, pollock, raw"
                            },
                            {
                                "ingredient_name": "fried batter",
                                "portion_type": "gram",
                                "portion_quantity": 100,
                                "gram_weight": 100
                            }
                        ]
                    }
                ]
            },
            {
                "food_name": "french fries",
                "portion_type": "ounce",
                "portion_quantity": 4,
                "gram_weight": 113,
                "usda_food_name": "Potatoes, french fried, frozen, oven-heated",
                "ingredients": [
                    {
                        "ingredient_name": "potato",
                        "portion_type": "gram",
                        "portion_quantity": 120,
                        "gram_weight": 120,
                        "usda_food_name": "Potatoes, fried, fast food"
                    },
                    {
                        "ingredient_name": "oil",
                        "portion_type": "gram",
                        "portion_quantity": 15,
                        "gram_weight": 15
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "potato wedges",
                        "portion_quantity": 1,
                        "portion_type": "plate",
                        "gram_weight": 150,
                        "usda_food_name": "Potatoes, wedges, frozen, prepared, baked, salted",
                        "ingredients": [
                            {
                                "ingredient_name": "potato",
                                "portion_type": "gram",
                                "portion_quantity": 130,
                                "gram_weight": 130,
                                "usda_food_name": "Potatoes, raw"
                            },
                            {
                                "ingredient_name": "oil",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20,
                                "usda_food_name": "Oil, vegetable"
                            }
                        ]
                    },
                    {
                        "food_name": "tater tots",
                        "portion_quantity": 1,
                        "portion_type": "plate",
                        "gram_weight": 140,
                        "usda_food_name": "Potatoes, tater tots, frozen, prepared, baked, salted",
                        "ingredients": [
                            {
                                "ingredient_name": "potato",
                                "portion_type": "gram",
                                "portion_quantity": 120,
                                "gram_weight": 120,
                                "usda_food_name": "Potatoes, raw"
                            },
                            {
                                "ingredient_name": "oil",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20,
                                "usda_food_name": "Oil, vegetable"
                            }
                        ]
                    },
                    {
                        "food_name": "onion rings",
                        "portion_quantity": 1,
                        "portion_type": "plate",
                        "gram_weight": 130,
                        "usda_food_name": "Onion rings, frozen, prepared, fried",
                        "ingredients": [
                            {
                                "ingredient_name": "onion",
                                "portion_type": "gram",
                                "portion_quantity": 80,
                                "gram_weight": 80,
                                "usda_food_name": "Onions, raw"
                            },
                            {
                                "ingredient_name": "batter",
                                "portion_type": "gram",
                                "portion_quantity": 50,
                                "gram_weight": 50
                            }
                        ]
                    },
                    {
                        "food_name": "mozzarella sticks",
                        "portion_quantity": 5,
                        "portion_type": "piece",
                        "gram_weight": 150,
                        "usda_food_name": "Mozzarella sticks, frozen, prepared, fried",
                        "ingredients": [
                            {
                                "ingredient_name": "mozzarella cheese",
                                "portion_type": "gram",
                                "portion_quantity": 100,
                                "gram_weight": 100,
                                "usda_food_name": "Cheese, mozzarella"
                            },
                            {
                                "ingredient_name": "batter",
                                "portion_type": "gram",
                                "portion_quantity": 50,
                                "gram_weight": 50
                            }
                        ]
                    },
                    {
                        "food_name": "sweet potato fries",
                        "portion_quantity": 1,
                        "portion_type": "plate",
                        "gram_weight": 140,
                        "usda_food_name": "Sweet potato fries, frozen, prepared, fried",
                        "ingredients": [
                            {
                                "ingredient_name": "sweet potato",
                                "portion_type": "gram",
                                "portion_quantity": 120,
                                "gram_weight": 120,
                                "usda_food_name": "Sweet potatoes, raw"
                            },
                            {
                                "ingredient_name": "oil",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20,
                                "usda_food_name": "Oil, vegetable"
                            }
                        ]
                    }
                ]
            },
            {
                "food_name": "tartar sauce",
                "portion_type": "tablespoon",
                "portion_quantity": 2,
                "gram_weight": 30,
                "usda_food_name": "Sauce, tartar",
                "ingredients": [
                    {
                        "ingredient_name": "mayonnaise",
                        "portion_type": "tablespoon",
                        "portion_quantity": 2,
                        "gram_weight": 30,
                        "usda_food_name": "Mayonnaise"
                    },
                    {
                        "ingredient_name": "pickle",
                        "portion_type": "teaspoon",
                        "portion_quantity": 1,
                        "gram_weight": 5,
                        "usda_food_name": "Pickles, cucumber, sweet"
                    },
                    {
                        "ingredient_name": "herb",
                        "portion_type": "teaspoon",
                        "portion_quantity": 0.5,
                        "gram_weight": 1
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "ranch dressing",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 30,
                        "usda_food_name": "Ranch dressing",
                        "ingredients": [
                            {
                                "ingredient_name": "mayonnaise",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1.5,
                                "gram_weight": 22,
                                "usda_food_name": "Mayonnaise"
                            },
                            {
                                "ingredient_name": "buttermilk",
                                "portion_type": "tablespoon",
                                "portion_quantity": 0.5,
                                "gram_weight": 8,
                                "usda_food_name": "Buttermilk"
                            },
                            {
                                "ingredient_name": "herbs",
                                "portion_type": "teaspoon",
                                "portion_quantity": 0.5,
                                "gram_weight": 1,
                                "usda_food_name": ""
                            }
                        ]
                    },
                    {
                        "food_name": "caesar dressing",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 30,
                        "usda_food_name": "Caesar salad dressing",
                        "ingredients": [
                            {
                                "ingredient_name": "mayonnaise",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1.5,
                                "gram_weight": 22,
                                "usda_food_name": "Mayonnaise"
                            },
                            {
                                "ingredient_name": "parmesan cheese",
                                "portion_type": "teaspoon",
                                "portion_quantity": 0.5,
                                "gram_weight": 4,
                                "usda_food_name": "Parmesan cheese"
                            },
                            {
                                "ingredient_name": "anchovy paste",
                                "portion_type": "teaspoon",
                                "portion_quantity": 0.5,
                                "gram_weight": 4,
                                "usda_food_name": "Anchovy paste"
                            }
                        ]
                    },
                    {
                        "food_name": "blue cheese dressing",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 30,
                        "usda_food_name": "Blue cheese dressing",
                        "ingredients": [
                            {
                                "ingredient_name": "mayonnaise",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1.5,
                                "gram_weight": 22,
                                "usda_food_name": "Mayonnaise"
                            },
                            {
                                "ingredient_name": "blue cheese",
                                "portion_type": "teaspoon",
                                "portion_quantity": 0.5,
                                "gram_weight": 8,
                                "usda_food_name": "Blue cheese"
                            },
                            {
                                "ingredient_name": "sour cream",
                                "portion_type": "teaspoon",
                                "portion_quantity": 0.5,
                                "gram_weight": 8,
                                "usda_food_name": "Sour cream"
                            }
                        ]
                    },
                    {
                        "food_name": "mayonnaise",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 30,
                        "usda_food_name": "Mayonnaise",
                        "ingredients": [
                            {
                                "ingredient_name": "egg yolk",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 15,
                                "usda_food_name": "Egg yolk"
                            },
                            {
                                "ingredient_name": "oil",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 13,
                                "usda_food_name": "Vegetable oil"
                            },
                            {
                                "ingredient_name": "vinegar",
                                "portion_type": "teaspoon",
                                "portion_quantity": 1,
                                "gram_weight": 5,
                                "usda_food_name": "Vinegar"
                            }
                        ]
                    },
                    {
                        "food_name": "aioli",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 30,
                        "usda_food_name": "Aioli",
                        "ingredients": [
                            {
                                "ingredient_name": "mayonnaise",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1.5,
                                "gram_weight": 22,
                                "usda_food_name": "Mayonnaise"
                            },
                            {
                                "ingredient_name": "garlic",
                                "portion_type": "teaspoon",
                                "portion_quantity": 0.5,
                                "gram_weight": 8,
                                "usda_food_name": "Garlic"
                            },
                            {
                                "ingredient_name": "lemon juice",
                                "portion_type": "teaspoon",
                                "portion_quantity": 0.5,
                                "gram_weight": 8,
                                "usda_food_name": "Lemon juice"
                            }
                        ]
                    }
                ]
            },
            {
                "food_name": "ketchup",
                "portion_type": "tablespoon",
                "portion_quantity": 2,
                "gram_weight": 30,
                "usda_food_name": "Ketchup",
                "ingredients": [
                    {
                        "ingredient_name": "tomato",
                        "portion_type": "gram",
                        "portion_quantity": 15,
                        "gram_weight": 15,
                        "usda_food_name": "Tomatoes, red, ripe, raw, year round average"
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "barbecue sauce",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 30,
                        "usda_food_name": "Barbecue sauce",
                        "ingredients": [
                            {
                                "ingredient_name": "Tomato",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15
                            },
                            {
                                "ingredient_name": "Vinegar",
                                "portion_type": "gram",
                                "portion_quantity": 5,
                                "gram_weight": 5
                            },
                            {
                                "ingredient_name": "Sugar",
                                "portion_type": "gram",
                                "portion_quantity": 5,
                                "gram_weight": 5
                            },
                            {
                                "ingredient_name": "Spices",
                                "portion_type": "gram",
                                "portion_quantity": 5,
                                "gram_weight": 5
                            }
                        ]
                    },
                    {
                        "food_name": "cocktail sauce",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 30,
                        "usda_food_name": "Cocktail sauce",
                        "ingredients": [
                            {
                                "ingredient_name": "Tomato",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15
                            },
                            {
                                "ingredient_name": "Horseradish",
                                "portion_type": "gram",
                                "portion_quantity": 5,
                                "gram_weight": 5
                            },
                            {
                                "ingredient_name": "Lemon juice",
                                "portion_type": "gram",
                                "portion_quantity": 5,
                                "gram_weight": 5
                            },
                            {
                                "ingredient_name": "Worcestershire sauce",
                                "portion_type": "gram",
                                "portion_quantity": 5,
                                "gram_weight": 5
                            }
                        ]
                    },
                    {
                        "food_name": "sweet chili sauce",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 30,
                        "usda_food_name": "Sweet chili sauce",
                        "ingredients": [
                            {
                                "ingredient_name": "Chili peppers",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            },
                            {
                                "ingredient_name": "Sugar",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            },
                            {
                                "ingredient_name": "Vinegar",
                                "portion_type": "gram",
                                "portion_quantity": 5,
                                "gram_weight": 5
                            },
                            {
                                "ingredient_name": "Garlic",
                                "portion_type": "gram",
                                "portion_quantity": 5,
                                "gram_weight": 5
                            }
                        ]
                    },
                    {
                        "food_name": "salsa",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 30,
                        "usda_food_name": "Salsa",
                        "ingredients": [
                            {
                                "ingredient_name": "Tomato",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15
                            },
                            {
                                "ingredient_name": "Onion",
                                "portion_type": "gram",
                                "portion_quantity": 5,
                                "gram_weight": 5
                            },
                            {
                                "ingredient_name": "Chili pepper",
                                "portion_type": "gram",
                                "portion_quantity": 5,
                                "gram_weight": 5
                            },
                            {
                                "ingredient_name": "Cilantro",
                                "portion_type": "gram",
                                "portion_quantity": 5,
                                "gram_weight": 5
                            }
                        ]
                    },
                    {
                        "food_name": "marinara sauce",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 30,
                        "usda_food_name": "Marinara sauce",
                        "ingredients": [
                            {
                                "ingredient_name": "Tomato",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20
                            },
                            {
                                "ingredient_name": "Garlic",
                                "portion_type": "gram",
                                "portion_quantity": 5,
                                "gram_weight": 5
                            },
                            {
                                "ingredient_name": "Olive oil",
                                "portion_type": "gram",
                                "portion_quantity": 5,
                                "gram_weight": 5
                            }
                        ]
                    }
                ]
            },
            {
                "food_name": "lemon wedge",
                "portion_type": "piece",
                "portion_quantity": 1,
                "gram_weight": 15,
                "usda_food_name": "Lemon, raw",
                "ingredients": [
                    {
                        "ingredient_name": "lemon",
                        "portion_type": "piece",
                        "portion_quantity": 1,
                        "gram_weight": 15,
                        "usda_food_name": "Lemon, raw"
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "lime wedge",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 20,
                        "usda_food_name": "Lime, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "Lime",
                                "portion_type": "piece",
                                "portion_quantity": 1,
                                "gram_weight": 20,
                                "usda_food_name": "Lime, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "orange wedge",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 30,
                        "usda_food_name": "Orange, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "Orange",
                                "portion_type": "piece",
                                "portion_quantity": 1,
                                "gram_weight": 30,
                                "usda_food_name": "Orange, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "grapefruit wedge",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 40,
                        "usda_food_name": "Grapefruit, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "Grapefruit",
                                "portion_type": "piece",
                                "portion_quantity": 1,
                                "gram_weight": 40,
                                "usda_food_name": "Grapefruit, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "yellow bell pepper slice",
                        "portion_quantity": 1,
                        "portion_type": "slice",
                        "gram_weight": 25,
                        "usda_food_name": "Peppers, sweet, yellow, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "Yellow bell pepper",
                                "portion_type": "slice",
                                "portion_quantity": 1,
                                "gram_weight": 25,
                                "usda_food_name": "Peppers, sweet, yellow, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "pineapple wedge",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 35,
                        "usda_food_name": "Pineapple, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "Pineapple",
                                "portion_type": "piece",
                                "portion_quantity": 1,
                                "gram_weight": 35,
                                "usda_food_name": "Pineapple, raw"
                            }
                        ]
                    }
                ]
            }
        ],
        "matched_entries": {
            "ketchup": {
                "db_matched_item": "Ketchup",
                "database": "survey",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 0.096,
                        "per_100_gram": 0.32
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 8.13,
                        "per_100_gram": 27.1
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 32.7,
                        "per_100_gram": 109.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 0.324,
                        "per_100_gram": 1.08
                    }
                },
                "micro_nutrients": {
                    "Alcohol, ethyl": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Water": {
                        "unit": "g",
                        "amount": 20.55,
                        "per_100_gram": 68.5
                    },
                    "Caffeine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Theobromine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 6.45,
                        "per_100_gram": 21.5
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 0.09,
                        "per_100_gram": 0.3
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 4.2,
                        "per_100_gram": 14.0
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 0.117,
                        "per_100_gram": 0.39
                    },
                    "Magnesium, Mg": {
                        "unit": "mg",
                        "amount": 4.2,
                        "per_100_gram": 14.0
                    },
                    "Phosphorus, P": {
                        "unit": "mg",
                        "amount": 7.8,
                        "per_100_gram": 26.0
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 79.5,
                        "per_100_gram": 265.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 278.4,
                        "per_100_gram": 928.0
                    },
                    "Zinc, Zn": {
                        "unit": "mg",
                        "amount": 0.048,
                        "per_100_gram": 0.16
                    },
                    "Copper, Cu": {
                        "unit": "mg",
                        "amount": 0.024,
                        "per_100_gram": 0.08
                    },
                    "Selenium, Se": {
                        "unit": "µg",
                        "amount": 0.21,
                        "per_100_gram": 0.7
                    },
                    "Retinol": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin A, RAE": {
                        "unit": "µg",
                        "amount": 7.8,
                        "per_100_gram": 26.0
                    },
                    "Carotene, beta": {
                        "unit": "µg",
                        "amount": 94.8,
                        "per_100_gram": 316.0
                    },
                    "Carotene, alpha": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin E (alpha-tocopherol)": {
                        "unit": "mg",
                        "amount": 0.438,
                        "per_100_gram": 1.46
                    },
                    "Vitamin D (D2 + D3)": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cryptoxanthin, beta": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Lycopene": {
                        "unit": "µg",
                        "amount": 3630.0,
                        "per_100_gram": 12100.0
                    },
                    "Lutein + zeaxanthin": {
                        "unit": "µg",
                        "amount": 48.3,
                        "per_100_gram": 161.0
                    },
                    "Vitamin C, total ascorbic acid": {
                        "unit": "mg",
                        "amount": 1.23,
                        "per_100_gram": 4.1
                    },
                    "Thiamin": {
                        "unit": "mg",
                        "amount": 0.003,
                        "per_100_gram": 0.01
                    },
                    "Riboflavin": {
                        "unit": "mg",
                        "amount": 0.051,
                        "per_100_gram": 0.17
                    },
                    "Niacin": {
                        "unit": "mg",
                        "amount": 0.429,
                        "per_100_gram": 1.43
                    },
                    "Vitamin B-6": {
                        "unit": "mg",
                        "amount": 0.048,
                        "per_100_gram": 0.16
                    },
                    "Folate, total": {
                        "unit": "µg",
                        "amount": 2.7,
                        "per_100_gram": 9.0
                    },
                    "Vitamin B-12": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Choline, total": {
                        "unit": "mg",
                        "amount": 3.75,
                        "per_100_gram": 12.5
                    },
                    "Vitamin K (phylloquinone)": {
                        "unit": "µg",
                        "amount": 0.9,
                        "per_100_gram": 3.0
                    },
                    "Folic acid": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Folate, food": {
                        "unit": "µg",
                        "amount": 2.7,
                        "per_100_gram": 9.0
                    },
                    "Folate, DFE": {
                        "unit": "µg",
                        "amount": 2.7,
                        "per_100_gram": 9.0
                    },
                    "Vitamin E, added": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin B-12, added": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 0.003,
                        "per_100_gram": 0.01
                    },
                    "SFA 4:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 6:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 8:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 10:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 12:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 14:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 16:0": {
                        "unit": "g",
                        "amount": 0.003,
                        "per_100_gram": 0.01
                    },
                    "SFA 18:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 18:1": {
                        "unit": "g",
                        "amount": 0.006,
                        "per_100_gram": 0.02
                    },
                    "PUFA 18:2": {
                        "unit": "g",
                        "amount": 0.012,
                        "per_100_gram": 0.04
                    },
                    "PUFA 18:3": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 20:4": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 22:6 n-3 (DHA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 16:1": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 18:4": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 20:1": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 20:5 n-3 (EPA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 22:1": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 22:5 n-3 (DPA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total monounsaturated": {
                        "unit": "g",
                        "amount": 0.006,
                        "per_100_gram": 0.02
                    },
                    "Fatty acids, total polyunsaturated": {
                        "unit": "g",
                        "amount": 0.012,
                        "per_100_gram": 0.04
                    }
                },
                "ingredients": "Catsup, Ketchup, restaurant",
                "nutrition_generation_time": null
            },
            "tartar sauce": {
                "db_matched_item": "TARTAR SAUCE, TARTAR",
                "database": "branded",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 6.0,
                        "per_100_gram": 20.0
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 5.01,
                        "per_100_gram": 16.7
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 69.9,
                        "per_100_gram": 233.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    }
                },
                "micro_nutrients": {
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 3.99,
                        "per_100_gram": 13.3
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 300.0,
                        "per_100_gram": 1000.0
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 5.1,
                        "per_100_gram": 17.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 0.999,
                        "per_100_gram": 3.33
                    }
                },
                "ingredients": "WATER, SWEET PICKLE RELISH (CUCUMBERS, DISTILLED VINEGAR, SUGAR, DEXTROSE, SALT, XANTHAN GUM, MUSTARD SEEDS, NATURAL FLAVOR, CURRY POWDER), SOYBEAN OIL, SUGAR, DIJON MUSTARD (WATER, MUSTARD SEEDS, VINEGAR, SALT, WHITE WINE, CITRIC ACID, TARTARIC ACID, SPICES), EGGS, MODIFIED CORN STARCH, DISTILLED VINEGAR, SALT, DEHYDRATED ONION, MODIFIED POTATO STARCH, EGG YOLKS, CANOLA OIL, LEMON JUICE CONCENTRATE, SORBIC ACID AND CALCIUM DISODIUM EDTA (USED TO PROTECT QUALITY), NATURAL FLAVOR, PAPRIKA EXTRACT, BETA-CAROTENE.",
                "nutrition_generation_time": null
            },
            "lemon wedge": {
                "db_matched_item": "Lemon, raw",
                "database": "survey",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 0.045,
                        "per_100_gram": 0.3
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 1.398,
                        "per_100_gram": 9.32
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 4.35,
                        "per_100_gram": 29.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 0.165,
                        "per_100_gram": 1.1
                    }
                },
                "micro_nutrients": {
                    "Alcohol, ethyl": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Water": {
                        "unit": "g",
                        "amount": 13.35,
                        "per_100_gram": 89.0
                    },
                    "Caffeine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Theobromine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 0.375,
                        "per_100_gram": 2.5
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 0.42,
                        "per_100_gram": 2.8
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 3.9,
                        "per_100_gram": 26.0
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 0.09,
                        "per_100_gram": 0.6
                    },
                    "Magnesium, Mg": {
                        "unit": "mg",
                        "amount": 1.2,
                        "per_100_gram": 8.0
                    },
                    "Phosphorus, P": {
                        "unit": "mg",
                        "amount": 2.4,
                        "per_100_gram": 16.0
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 20.7,
                        "per_100_gram": 138.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 0.3,
                        "per_100_gram": 2.0
                    },
                    "Zinc, Zn": {
                        "unit": "mg",
                        "amount": 0.009,
                        "per_100_gram": 0.06
                    },
                    "Copper, Cu": {
                        "unit": "mg",
                        "amount": 0.006,
                        "per_100_gram": 0.04
                    },
                    "Selenium, Se": {
                        "unit": "µg",
                        "amount": 0.06,
                        "per_100_gram": 0.4
                    },
                    "Retinol": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin A, RAE": {
                        "unit": "µg",
                        "amount": 0.15,
                        "per_100_gram": 1.0
                    },
                    "Carotene, beta": {
                        "unit": "µg",
                        "amount": 0.45,
                        "per_100_gram": 3.0
                    },
                    "Carotene, alpha": {
                        "unit": "µg",
                        "amount": 0.15,
                        "per_100_gram": 1.0
                    },
                    "Vitamin E (alpha-tocopherol)": {
                        "unit": "mg",
                        "amount": 0.0225,
                        "per_100_gram": 0.15
                    },
                    "Vitamin D (D2 + D3)": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cryptoxanthin, beta": {
                        "unit": "µg",
                        "amount": 3.0,
                        "per_100_gram": 20.0
                    },
                    "Lycopene": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Lutein + zeaxanthin": {
                        "unit": "µg",
                        "amount": 1.65,
                        "per_100_gram": 11.0
                    },
                    "Vitamin C, total ascorbic acid": {
                        "unit": "mg",
                        "amount": 7.95,
                        "per_100_gram": 53.0
                    },
                    "Thiamin": {
                        "unit": "mg",
                        "amount": 0.006,
                        "per_100_gram": 0.04
                    },
                    "Riboflavin": {
                        "unit": "mg",
                        "amount": 0.003,
                        "per_100_gram": 0.02
                    },
                    "Niacin": {
                        "unit": "mg",
                        "amount": 0.015,
                        "per_100_gram": 0.1
                    },
                    "Vitamin B-6": {
                        "unit": "mg",
                        "amount": 0.012,
                        "per_100_gram": 0.08
                    },
                    "Folate, total": {
                        "unit": "µg",
                        "amount": 1.65,
                        "per_100_gram": 11.0
                    },
                    "Vitamin B-12": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Choline, total": {
                        "unit": "mg",
                        "amount": 0.765,
                        "per_100_gram": 5.1
                    },
                    "Vitamin K (phylloquinone)": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Folic acid": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Folate, food": {
                        "unit": "µg",
                        "amount": 1.65,
                        "per_100_gram": 11.0
                    },
                    "Folate, DFE": {
                        "unit": "µg",
                        "amount": 1.65,
                        "per_100_gram": 11.0
                    },
                    "Vitamin E, added": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin B-12, added": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 0.006,
                        "per_100_gram": 0.04
                    },
                    "SFA 4:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 6:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 8:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 10:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 12:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 14:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 16:0": {
                        "unit": "g",
                        "amount": 0.006,
                        "per_100_gram": 0.04
                    },
                    "SFA 18:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 18:1": {
                        "unit": "g",
                        "amount": 0.0015,
                        "per_100_gram": 0.01
                    },
                    "PUFA 18:2": {
                        "unit": "g",
                        "amount": 0.009,
                        "per_100_gram": 0.06
                    },
                    "PUFA 18:3": {
                        "unit": "g",
                        "amount": 0.0045,
                        "per_100_gram": 0.03
                    },
                    "PUFA 20:4": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 22:6 n-3 (DHA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 16:1": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 18:4": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 20:1": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 20:5 n-3 (EPA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 22:1": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 22:5 n-3 (DPA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total monounsaturated": {
                        "unit": "g",
                        "amount": 0.0015,
                        "per_100_gram": 0.01
                    },
                    "Fatty acids, total polyunsaturated": {
                        "unit": "g",
                        "amount": 0.0135,
                        "per_100_gram": 0.09
                    }
                },
                "ingredients": "Lemons, raw, without peel",
                "nutrition_generation_time": null
            },
            "beer battered fish": {
                "db_matched_item": "beer battered fish",
                "database": "openai",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 0,
                        "per_100_gram": 0
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 0,
                        "per_100_gram": 0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 0,
                        "per_100_gram": 0
                    },
                    "Calories": {
                        "unit": "kcal",
                        "amount": 0,
                        "per_100_gram": 0
                    }
                },
                "micro_nutrients": [],
                "ingredients": "fish fillet, batter",
                "nutrition_generation_time": 2.286827510000876
            },
            "french fries": {
                "db_matched_item": "french fries",
                "database": "openai",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 15,
                        "per_100_gram": 13.27
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 25.2,
                        "per_100_gram": 22.3
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 3.4,
                        "per_100_gram": 3.01
                    },
                    "Calories": {
                        "unit": "kcal",
                        "amount": 312,
                        "per_100_gram": 276.11
                    }
                },
                "micro_nutrients": [
                    {
                        "Water": {
                            "unit": "g",
                            "amount": 68.4,
                            "per_100_gram": 60.53
                        }
                    },
                    {
                        "Alcohol (ethyl)": {
                            "unit": "g",
                            "amount": 0,
                            "per_100_gram": 0
                        }
                    }
                ],
                "ingredients": "potato, oil",
                "nutrition_generation_time": 3.2925187290002214
            }
        },
        "nutrition_summary": {
            "macro_nutrients": {
                "Fat": {
                    "unit": "g",
                    "amount": 6.141
                },
                "Carbohydrate": {
                    "unit": "g",
                    "amount": 14.538
                },
                "calories": {
                    "unit": "kcal",
                    "amount": 106.95
                },
                "Protein": {
                    "unit": "g",
                    "amount": 0.489
                }
            },
            "micro_nutrients": {
                "Alcohol, ethyl": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Water": {
                    "unit": "g",
                    "amount": 33.9
                },
                "Caffeine": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Theobromine": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Total Sugars": {
                    "unit": "g",
                    "amount": 10.815
                },
                "Fiber, total dietary": {
                    "unit": "g",
                    "amount": 0.51
                },
                "Calcium, Ca": {
                    "unit": "mg",
                    "amount": 8.1
                },
                "Iron, Fe": {
                    "unit": "mg",
                    "amount": 0.207
                },
                "Magnesium, Mg": {
                    "unit": "mg",
                    "amount": 5.4
                },
                "Phosphorus, P": {
                    "unit": "mg",
                    "amount": 10.2
                },
                "Potassium, K": {
                    "unit": "mg",
                    "amount": 100.2
                },
                "Sodium, Na": {
                    "unit": "mg",
                    "amount": 578.7
                },
                "Zinc, Zn": {
                    "unit": "mg",
                    "amount": 0.057
                },
                "Copper, Cu": {
                    "unit": "mg",
                    "amount": 0.03
                },
                "Selenium, Se": {
                    "unit": "µg",
                    "amount": 0.27
                },
                "Retinol": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Vitamin A, RAE": {
                    "unit": "µg",
                    "amount": 7.95
                },
                "Carotene, beta": {
                    "unit": "µg",
                    "amount": 95.25
                },
                "Carotene, alpha": {
                    "unit": "µg",
                    "amount": 0.15
                },
                "Vitamin E (alpha-tocopherol)": {
                    "unit": "mg",
                    "amount": 0.4605
                },
                "Vitamin D (D2 + D3)": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Cryptoxanthin, beta": {
                    "unit": "µg",
                    "amount": 3.0
                },
                "Lycopene": {
                    "unit": "µg",
                    "amount": 3630.0
                },
                "Lutein + zeaxanthin": {
                    "unit": "µg",
                    "amount": 49.95
                },
                "Vitamin C, total ascorbic acid": {
                    "unit": "mg",
                    "amount": 9.18
                },
                "Thiamin": {
                    "unit": "mg",
                    "amount": 0.009
                },
                "Riboflavin": {
                    "unit": "mg",
                    "amount": 0.054
                },
                "Niacin": {
                    "unit": "mg",
                    "amount": 0.444
                },
                "Vitamin B-6": {
                    "unit": "mg",
                    "amount": 0.06
                },
                "Folate, total": {
                    "unit": "µg",
                    "amount": 4.35
                },
                "Vitamin B-12": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Choline, total": {
                    "unit": "mg",
                    "amount": 4.515
                },
                "Vitamin K (phylloquinone)": {
                    "unit": "µg",
                    "amount": 0.9
                },
                "Folic acid": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Folate, food": {
                    "unit": "µg",
                    "amount": 4.35
                },
                "Folate, DFE": {
                    "unit": "µg",
                    "amount": 4.35
                },
                "Vitamin E, added": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Vitamin B-12, added": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Cholesterol": {
                    "unit": "mg",
                    "amount": 5.1
                },
                "Fatty acids, total saturated": {
                    "unit": "g",
                    "amount": 1.008
                },
                "SFA 4:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 6:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 8:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 10:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 12:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 14:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 16:0": {
                    "unit": "g",
                    "amount": 0.009
                },
                "SFA 18:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "MUFA 18:1": {
                    "unit": "g",
                    "amount": 0.0075
                },
                "PUFA 18:2": {
                    "unit": "g",
                    "amount": 0.021
                },
                "PUFA 18:3": {
                    "unit": "g",
                    "amount": 0.0045
                },
                "PUFA 20:4": {
                    "unit": "g",
                    "amount": 0.0
                },
                "PUFA 22:6 n-3 (DHA)": {
                    "unit": "g",
                    "amount": 0.0
                },
                "MUFA 16:1": {
                    "unit": "g",
                    "amount": 0.0
                },
                "PUFA 18:4": {
                    "unit": "g",
                    "amount": 0.0
                },
                "MUFA 20:1": {
                    "unit": "g",
                    "amount": 0.0
                },
                "PUFA 20:5 n-3 (EPA)": {
                    "unit": "g",
                    "amount": 0.0
                },
                "MUFA 22:1": {
                    "unit": "g",
                    "amount": 0.0
                },
                "PUFA 22:5 n-3 (DPA)": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Fatty acids, total monounsaturated": {
                    "unit": "g",
                    "amount": 0.0075
                },
                "Fatty acids, total polyunsaturated": {
                    "unit": "g",
                    "amount": 0.0255
                }
            }
        }
    },
    "image_processing_time": 22.729476544000136,
    "search_time": 7.086642127000232,
    "summary_time": 0.0014746429988008458
},
{
    "summary": {
        "identified_foods": [
            {
                "food_name": "samosa",
                "portion_type": "piece",
                "portion_quantity": 2,
                "gram_weight": 140,
                "ingredients": [
                    {
                        "ingredient_name": "wheat flour",
                        "portion_type": "gram",
                        "portion_quantity": 50,
                        "gram_weight": 50,
                        "usda_food_name": "Flour, whole-wheat"
                    },
                    {
                        "ingredient_name": "potato",
                        "portion_type": "gram",
                        "portion_quantity": 70,
                        "gram_weight": 70,
                        "usda_food_name": "Potatoes, boiled, drained, without salt"
                    },
                    {
                        "ingredient_name": "green pea",
                        "portion_type": "gram",
                        "portion_quantity": 10,
                        "gram_weight": 10,
                        "usda_food_name": "Peas, green, cooked, boiled, drained, without salt"
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "empanada",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 150,
                        "usda_food_name": "Empanada",
                        "ingredients": [
                            {
                                "ingredient_name": "flour dough",
                                "portion_type": "gram",
                                "portion_quantity": 100,
                                "gram_weight": 100
                            },
                            {
                                "ingredient_name": "ground beef",
                                "portion_type": "gram",
                                "portion_quantity": 30,
                                "gram_weight": 30
                            },
                            {
                                "ingredient_name": "onion",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            },
                            {
                                "ingredient_name": "oil",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            }
                        ]
                    },
                    {
                        "food_name": "fried turnover",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 140,
                        "usda_food_name": "Turnover, fried",
                        "ingredients": [
                            {
                                "ingredient_name": "pastry dough",
                                "portion_type": "gram",
                                "portion_quantity": 90,
                                "gram_weight": 90
                            },
                            {
                                "ingredient_name": "potato filling",
                                "portion_type": "gram",
                                "portion_quantity": 40,
                                "gram_weight": 40
                            },
                            {
                                "ingredient_name": "oil",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            }
                        ]
                    },
                    {
                        "food_name": "fried pierogi",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 130,
                        "usda_food_name": "Pierogi, fried",
                        "ingredients": [
                            {
                                "ingredient_name": "dough",
                                "portion_type": "gram",
                                "portion_quantity": 80,
                                "gram_weight": 80
                            },
                            {
                                "ingredient_name": "potato filling",
                                "portion_type": "gram",
                                "portion_quantity": 40,
                                "gram_weight": 40
                            },
                            {
                                "ingredient_name": "oil",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            }
                        ]
                    },
                    {
                        "food_name": "fried wonton",
                        "portion_quantity": 2,
                        "portion_type": "piece",
                        "gram_weight": 120,
                        "usda_food_name": "Wonton, fried",
                        "ingredients": [
                            {
                                "ingredient_name": "wonton wrapper",
                                "portion_type": "gram",
                                "portion_quantity": 40,
                                "gram_weight": 40
                            },
                            {
                                "ingredient_name": "ground pork",
                                "portion_type": "gram",
                                "portion_quantity": 40,
                                "gram_weight": 40
                            },
                            {
                                "ingredient_name": "oil",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20
                            }
                        ]
                    },
                    {
                        "food_name": "fried stuffed pastry",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 150,
                        "usda_food_name": "Pastry, fried, stuffed",
                        "ingredients": [
                            {
                                "ingredient_name": "pastry dough",
                                "portion_type": "gram",
                                "portion_quantity": 100,
                                "gram_weight": 100
                            },
                            {
                                "ingredient_name": "vegetable filling",
                                "portion_type": "gram",
                                "portion_quantity": 40,
                                "gram_weight": 40
                            },
                            {
                                "ingredient_name": "oil",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            }
                        ]
                    }
                ]
            }
        ],
        "matched_entries": {
            "samosa": {
                "db_matched_item": "Samosa",
                "database": "survey",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 24.5,
                        "per_100_gram": 17.5
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 46.48,
                        "per_100_gram": 33.2
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 434.0,
                        "per_100_gram": 310.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 7.196,
                        "per_100_gram": 5.14
                    }
                },
                "micro_nutrients": {
                    "Alcohol, ethyl": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Water": {
                        "unit": "g",
                        "amount": 59.78,
                        "per_100_gram": 42.7
                    },
                    "Caffeine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Theobromine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 1.792,
                        "per_100_gram": 1.28
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 2.52,
                        "per_100_gram": 1.8
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 46.2,
                        "per_100_gram": 33.0
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 3.024,
                        "per_100_gram": 2.16
                    },
                    "Magnesium, Mg": {
                        "unit": "mg",
                        "amount": 22.4,
                        "per_100_gram": 16.0
                    },
                    "Phosphorus, P": {
                        "unit": "mg",
                        "amount": 102.2,
                        "per_100_gram": 73.0
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 232.4,
                        "per_100_gram": 166.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 543.2,
                        "per_100_gram": 388.0
                    },
                    "Zinc, Zn": {
                        "unit": "mg",
                        "amount": 0.602,
                        "per_100_gram": 0.43
                    },
                    "Copper, Cu": {
                        "unit": "mg",
                        "amount": 0.084,
                        "per_100_gram": 0.06
                    },
                    "Selenium, Se": {
                        "unit": "µg",
                        "amount": 8.54,
                        "per_100_gram": 6.1
                    },
                    "Retinol": {
                        "unit": "µg",
                        "amount": 68.6,
                        "per_100_gram": 49.0
                    },
                    "Vitamin A, RAE": {
                        "unit": "µg",
                        "amount": 75.6,
                        "per_100_gram": 54.0
                    },
                    "Carotene, beta": {
                        "unit": "µg",
                        "amount": 79.8,
                        "per_100_gram": 57.0
                    },
                    "Carotene, alpha": {
                        "unit": "µg",
                        "amount": 1.4,
                        "per_100_gram": 1.0
                    },
                    "Vitamin E (alpha-tocopherol)": {
                        "unit": "mg",
                        "amount": 3.332,
                        "per_100_gram": 2.38
                    },
                    "Vitamin D (D2 + D3)": {
                        "unit": "µg",
                        "amount": 0.14,
                        "per_100_gram": 0.1
                    },
                    "Cryptoxanthin, beta": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Lycopene": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Lutein + zeaxanthin": {
                        "unit": "µg",
                        "amount": 127.4,
                        "per_100_gram": 91.0
                    },
                    "Vitamin C, total ascorbic acid": {
                        "unit": "mg",
                        "amount": 0.56,
                        "per_100_gram": 0.4
                    },
                    "Thiamin": {
                        "unit": "mg",
                        "amount": 0.434,
                        "per_100_gram": 0.31
                    },
                    "Riboflavin": {
                        "unit": "mg",
                        "amount": 0.28,
                        "per_100_gram": 0.2
                    },
                    "Niacin": {
                        "unit": "mg",
                        "amount": 3.612,
                        "per_100_gram": 2.58
                    },
                    "Vitamin B-6": {
                        "unit": "mg",
                        "amount": 0.098,
                        "per_100_gram": 0.07
                    },
                    "Folate, total": {
                        "unit": "µg",
                        "amount": 61.6,
                        "per_100_gram": 44.0
                    },
                    "Vitamin B-12": {
                        "unit": "µg",
                        "amount": 0.14,
                        "per_100_gram": 0.1
                    },
                    "Choline, total": {
                        "unit": "mg",
                        "amount": 16.52,
                        "per_100_gram": 11.8
                    },
                    "Vitamin K (phylloquinone)": {
                        "unit": "µg",
                        "amount": 19.6,
                        "per_100_gram": 14.0
                    },
                    "Folic acid": {
                        "unit": "µg",
                        "amount": 47.6,
                        "per_100_gram": 34.0
                    },
                    "Folate, food": {
                        "unit": "µg",
                        "amount": 14.0,
                        "per_100_gram": 10.0
                    },
                    "Folate, DFE": {
                        "unit": "µg",
                        "amount": 95.2,
                        "per_100_gram": 68.0
                    },
                    "Vitamin E, added": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin B-12, added": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 19.6,
                        "per_100_gram": 14.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 6.174,
                        "per_100_gram": 4.41
                    },
                    "SFA 4:0": {
                        "unit": "g",
                        "amount": 0.154,
                        "per_100_gram": 0.11
                    },
                    "SFA 6:0": {
                        "unit": "g",
                        "amount": 0.112,
                        "per_100_gram": 0.08
                    },
                    "SFA 8:0": {
                        "unit": "g",
                        "amount": 0.07,
                        "per_100_gram": 0.05
                    },
                    "SFA 10:0": {
                        "unit": "g",
                        "amount": 0.168,
                        "per_100_gram": 0.12
                    },
                    "SFA 12:0": {
                        "unit": "g",
                        "amount": 0.182,
                        "per_100_gram": 0.13
                    },
                    "SFA 14:0": {
                        "unit": "g",
                        "amount": 0.616,
                        "per_100_gram": 0.44
                    },
                    "SFA 16:0": {
                        "unit": "g",
                        "amount": 3.486,
                        "per_100_gram": 2.49
                    },
                    "SFA 18:0": {
                        "unit": "g",
                        "amount": 1.134,
                        "per_100_gram": 0.81
                    },
                    "MUFA 18:1": {
                        "unit": "g",
                        "amount": 8.26,
                        "per_100_gram": 5.9
                    },
                    "PUFA 18:2": {
                        "unit": "g",
                        "amount": 6.23,
                        "per_100_gram": 4.45
                    },
                    "PUFA 18:3": {
                        "unit": "g",
                        "amount": 0.798,
                        "per_100_gram": 0.57
                    },
                    "PUFA 20:4": {
                        "unit": "g",
                        "amount": 0.014,
                        "per_100_gram": 0.01
                    },
                    "PUFA 22:6 n-3 (DHA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 16:1": {
                        "unit": "g",
                        "amount": 0.154,
                        "per_100_gram": 0.11
                    },
                    "PUFA 18:4": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 20:1": {
                        "unit": "g",
                        "amount": 0.126,
                        "per_100_gram": 0.09
                    },
                    "PUFA 20:5 n-3 (EPA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 22:1": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 22:5 n-3 (DPA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total monounsaturated": {
                        "unit": "g",
                        "amount": 8.624,
                        "per_100_gram": 6.16
                    },
                    "Fatty acids, total polyunsaturated": {
                        "unit": "g",
                        "amount": 7.042,
                        "per_100_gram": 5.03
                    }
                },
                "ingredients": "Potatoes, mashed, ready-to-eat, Vegetable oil, NFS, Butter, stick, unsalted, Flour, wheat, all-purpose, enriched, bleached, Yogurt, plain, whole milk, Peas, green, frozen, cooked, boiled, drained, without salt, Salt, table",
                "nutrition_generation_time": null
            }
        },
        "nutrition_summary": {
            "macro_nutrients": {
                "Fat": {
                    "unit": "g",
                    "amount": 24.5
                },
                "Carbohydrate": {
                    "unit": "g",
                    "amount": 46.48
                },
                "calories": {
                    "unit": "kcal",
                    "amount": 434.0
                },
                "Protein": {
                    "unit": "g",
                    "amount": 7.196
                }
            },
            "micro_nutrients": {
                "Alcohol, ethyl": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Water": {
                    "unit": "g",
                    "amount": 59.78
                },
                "Caffeine": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Theobromine": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Total Sugars": {
                    "unit": "g",
                    "amount": 1.792
                },
                "Fiber, total dietary": {
                    "unit": "g",
                    "amount": 2.52
                },
                "Calcium, Ca": {
                    "unit": "mg",
                    "amount": 46.2
                },
                "Iron, Fe": {
                    "unit": "mg",
                    "amount": 3.024
                },
                "Magnesium, Mg": {
                    "unit": "mg",
                    "amount": 22.4
                },
                "Phosphorus, P": {
                    "unit": "mg",
                    "amount": 102.2
                },
                "Potassium, K": {
                    "unit": "mg",
                    "amount": 232.4
                },
                "Sodium, Na": {
                    "unit": "mg",
                    "amount": 543.2
                },
                "Zinc, Zn": {
                    "unit": "mg",
                    "amount": 0.602
                },
                "Copper, Cu": {
                    "unit": "mg",
                    "amount": 0.084
                },
                "Selenium, Se": {
                    "unit": "µg",
                    "amount": 8.54
                },
                "Retinol": {
                    "unit": "µg",
                    "amount": 68.6
                },
                "Vitamin A, RAE": {
                    "unit": "µg",
                    "amount": 75.6
                },
                "Carotene, beta": {
                    "unit": "µg",
                    "amount": 79.8
                },
                "Carotene, alpha": {
                    "unit": "µg",
                    "amount": 1.4
                },
                "Vitamin E (alpha-tocopherol)": {
                    "unit": "mg",
                    "amount": 3.332
                },
                "Vitamin D (D2 + D3)": {
                    "unit": "µg",
                    "amount": 0.14
                },
                "Cryptoxanthin, beta": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Lycopene": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Lutein + zeaxanthin": {
                    "unit": "µg",
                    "amount": 127.4
                },
                "Vitamin C, total ascorbic acid": {
                    "unit": "mg",
                    "amount": 0.56
                },
                "Thiamin": {
                    "unit": "mg",
                    "amount": 0.434
                },
                "Riboflavin": {
                    "unit": "mg",
                    "amount": 0.28
                },
                "Niacin": {
                    "unit": "mg",
                    "amount": 3.612
                },
                "Vitamin B-6": {
                    "unit": "mg",
                    "amount": 0.098
                },
                "Folate, total": {
                    "unit": "µg",
                    "amount": 61.6
                },
                "Vitamin B-12": {
                    "unit": "µg",
                    "amount": 0.14
                },
                "Choline, total": {
                    "unit": "mg",
                    "amount": 16.52
                },
                "Vitamin K (phylloquinone)": {
                    "unit": "µg",
                    "amount": 19.6
                },
                "Folic acid": {
                    "unit": "µg",
                    "amount": 47.6
                },
                "Folate, food": {
                    "unit": "µg",
                    "amount": 14.0
                },
                "Folate, DFE": {
                    "unit": "µg",
                    "amount": 95.2
                },
                "Vitamin E, added": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Vitamin B-12, added": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Cholesterol": {
                    "unit": "mg",
                    "amount": 19.6
                },
                "Fatty acids, total saturated": {
                    "unit": "g",
                    "amount": 6.174
                },
                "SFA 4:0": {
                    "unit": "g",
                    "amount": 0.154
                },
                "SFA 6:0": {
                    "unit": "g",
                    "amount": 0.112
                },
                "SFA 8:0": {
                    "unit": "g",
                    "amount": 0.07
                },
                "SFA 10:0": {
                    "unit": "g",
                    "amount": 0.168
                },
                "SFA 12:0": {
                    "unit": "g",
                    "amount": 0.182
                },
                "SFA 14:0": {
                    "unit": "g",
                    "amount": 0.616
                },
                "SFA 16:0": {
                    "unit": "g",
                    "amount": 3.486
                },
                "SFA 18:0": {
                    "unit": "g",
                    "amount": 1.134
                },
                "MUFA 18:1": {
                    "unit": "g",
                    "amount": 8.26
                },
                "PUFA 18:2": {
                    "unit": "g",
                    "amount": 6.23
                },
                "PUFA 18:3": {
                    "unit": "g",
                    "amount": 0.798
                },
                "PUFA 20:4": {
                    "unit": "g",
                    "amount": 0.014
                },
                "PUFA 22:6 n-3 (DHA)": {
                    "unit": "g",
                    "amount": 0.0
                },
                "MUFA 16:1": {
                    "unit": "g",
                    "amount": 0.154
                },
                "PUFA 18:4": {
                    "unit": "g",
                    "amount": 0.0
                },
                "MUFA 20:1": {
                    "unit": "g",
                    "amount": 0.126
                },
                "PUFA 20:5 n-3 (EPA)": {
                    "unit": "g",
                    "amount": 0.0
                },
                "MUFA 22:1": {
                    "unit": "g",
                    "amount": 0.0
                },
                "PUFA 22:5 n-3 (DPA)": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Fatty acids, total monounsaturated": {
                    "unit": "g",
                    "amount": 8.624
                },
                "Fatty acids, total polyunsaturated": {
                    "unit": "g",
                    "amount": 7.042
                }
            }
        }
    },
    "image_processing_time": 8.840231517000575,
    "search_time": 0.6990078489998268,
    "summary_time": 0.0008628790001239395
},
{
    "summary": {
        "identified_foods": [
            {
                "food_name": "tuna sashimi",
                "portion_type": "gram",
                "portion_quantity": 100,
                "gram_weight": 100,
                "usda_food_name": "Fish, tuna, raw",
                "ingredients": [
                    {
                        "ingredient_name": "tuna",
                        "portion_type": "gram",
                        "portion_quantity": 100,
                        "gram_weight": 100,
                        "usda_food_name": "Fish, tuna, raw"
                    },
                    {
                        "ingredient_name": "onion",
                        "portion_type": "gram",
                        "portion_quantity": 15,
                        "gram_weight": 15,
                        "usda_food_name": "Onions, raw"
                    },
                    {
                        "ingredient_name": "sprout",
                        "portion_type": "gram",
                        "portion_quantity": 10,
                        "gram_weight": 10
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "salmon sashimi",
                        "portion_quantity": 5,
                        "portion_type": "slice",
                        "gram_weight": 100,
                        "usda_food_name": "Fish, salmon, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "Salmon",
                                "portion_type": "slice",
                                "portion_quantity": 5,
                                "gram_weight": 100,
                                "usda_food_name": "Fish, salmon, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "yellowtail sashimi",
                        "portion_quantity": 5,
                        "portion_type": "slice",
                        "gram_weight": 100,
                        "usda_food_name": "Fish, yellowtail, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "Yellowtail",
                                "portion_type": "slice",
                                "portion_quantity": 5,
                                "gram_weight": 100,
                                "usda_food_name": "Fish, yellowtail, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "octopus sashimi",
                        "portion_quantity": 5,
                        "portion_type": "slice",
                        "gram_weight": 100,
                        "usda_food_name": "Octopus, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "Octopus",
                                "portion_type": "slice",
                                "portion_quantity": 5,
                                "gram_weight": 100,
                                "usda_food_name": "Octopus, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "scallop sashimi",
                        "portion_quantity": 5,
                        "portion_type": "slice",
                        "gram_weight": 100,
                        "usda_food_name": "Scallop, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "Scallop",
                                "portion_type": "slice",
                                "portion_quantity": 5,
                                "gram_weight": 100,
                                "usda_food_name": "Scallop, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "white tuna sashimi",
                        "portion_quantity": 5,
                        "portion_type": "slice",
                        "gram_weight": 100,
                        "usda_food_name": "Fish, albacore, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "White tuna (Albacore)",
                                "portion_type": "slice",
                                "portion_quantity": 5,
                                "gram_weight": 100,
                                "usda_food_name": "Fish, albacore, raw"
                            }
                        ]
                    }
                ]
            },
            {
                "food_name": "red onion slices",
                "portion_type": "gram",
                "portion_quantity": 15,
                "gram_weight": 15,
                "usda_food_name": "Onions, red, raw",
                "ingredients": [
                    {
                        "ingredient_name": "red onion",
                        "portion_type": "gram",
                        "portion_quantity": 30,
                        "gram_weight": 30,
                        "usda_food_name": "Onions, raw, red"
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "white onion slices",
                        "portion_quantity": 10,
                        "portion_type": "gram",
                        "gram_weight": 10,
                        "usda_food_name": "Onions, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "White onion",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10,
                                "usda_food_name": "Onions, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "shallot slices",
                        "portion_quantity": 10,
                        "portion_type": "gram",
                        "gram_weight": 10,
                        "usda_food_name": "Shallots, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "Shallot",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10,
                                "usda_food_name": "Shallots, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "red cabbage slices",
                        "portion_quantity": 10,
                        "portion_type": "gram",
                        "gram_weight": 10,
                        "usda_food_name": "Cabbage, red, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "Red cabbage",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10,
                                "usda_food_name": "Cabbage, red, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "radish slices",
                        "portion_quantity": 10,
                        "portion_type": "gram",
                        "gram_weight": 10,
                        "usda_food_name": "Radishes, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "Radish",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10,
                                "usda_food_name": "Radishes, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "purple carrot slices",
                        "portion_quantity": 10,
                        "portion_type": "gram",
                        "gram_weight": 10,
                        "usda_food_name": "Carrots, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "Purple carrot",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10,
                                "usda_food_name": "Carrots, raw"
                            }
                        ]
                    }
                ]
            },
            {
                "food_name": "sprouts",
                "portion_type": "cup",
                "portion_quantity": 0.25,
                "gram_weight": 30,
                "usda_food_name": "Sprouts, raw",
                "ingredients": [
                    {
                        "ingredient_name": "sprouts",
                        "portion_type": "gram",
                        "portion_quantity": 50,
                        "gram_weight": 50,
                        "usda_food_name": "Sprouts, mung bean"
                    },
                    {
                        "ingredient_name": "onion",
                        "portion_type": "gram",
                        "portion_quantity": 10,
                        "gram_weight": 10,
                        "usda_food_name": "Onion, raw"
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "alfalfa sprouts",
                        "portion_quantity": 1,
                        "portion_type": "cup",
                        "gram_weight": 33,
                        "usda_food_name": "Sprouts, alfalfa",
                        "ingredients": [
                            {
                                "ingredient_name": "alfalfa sprouts",
                                "portion_type": "cup",
                                "portion_quantity": 1,
                                "gram_weight": 33,
                                "usda_food_name": "Sprouts, alfalfa"
                            }
                        ]
                    },
                    {
                        "food_name": "mung bean sprouts",
                        "portion_quantity": 1,
                        "portion_type": "cup",
                        "gram_weight": 104,
                        "usda_food_name": "Sprouts, mung bean",
                        "ingredients": [
                            {
                                "ingredient_name": "mung bean sprouts",
                                "portion_type": "cup",
                                "portion_quantity": 1,
                                "gram_weight": 104,
                                "usda_food_name": "Sprouts, mung bean"
                            }
                        ]
                    },
                    {
                        "food_name": "radish sprouts",
                        "portion_quantity": 1,
                        "portion_type": "cup",
                        "gram_weight": 29,
                        "usda_food_name": "Sprouts, radish",
                        "ingredients": [
                            {
                                "ingredient_name": "radish sprouts",
                                "portion_type": "cup",
                                "portion_quantity": 1,
                                "gram_weight": 29,
                                "usda_food_name": "Sprouts, radish"
                            }
                        ]
                    },
                    {
                        "food_name": "broccoli sprouts",
                        "portion_quantity": 1,
                        "portion_type": "cup",
                        "gram_weight": 34,
                        "usda_food_name": "Sprouts, broccoli",
                        "ingredients": [
                            {
                                "ingredient_name": "broccoli sprouts",
                                "portion_type": "cup",
                                "portion_quantity": 1,
                                "gram_weight": 34,
                                "usda_food_name": "Sprouts, broccoli"
                            }
                        ]
                    },
                    {
                        "food_name": "clover sprouts",
                        "portion_quantity": 1,
                        "portion_type": "cup",
                        "gram_weight": 33,
                        "usda_food_name": "Sprouts, clover",
                        "ingredients": [
                            {
                                "ingredient_name": "clover sprouts",
                                "portion_type": "cup",
                                "portion_quantity": 1,
                                "gram_weight": 33,
                                "usda_food_name": "Sprouts, clover"
                            }
                        ]
                    }
                ]
            },
            {
                "food_name": "sesame seeds",
                "portion_type": "teaspoon",
                "portion_quantity": 1,
                "gram_weight": 3,
                "usda_food_name": "Sesame seeds",
                "ingredients": [],
                "alternatives": [
                    {
                        "food_name": "quinoa seeds",
                        "portion_quantity": 1,
                        "portion_type": "tablespoon",
                        "gram_weight": 12,
                        "usda_food_name": "Quinoa",
                        "ingredients": [
                            {
                                "ingredient_name": "quinoa seeds",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 12,
                                "usda_food_name": "Quinoa"
                            }
                        ]
                    },
                    {
                        "food_name": "poppy seeds",
                        "portion_quantity": 1,
                        "portion_type": "tablespoon",
                        "gram_weight": 9,
                        "usda_food_name": "Poppy seeds",
                        "ingredients": [
                            {
                                "ingredient_name": "poppy seeds",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 9,
                                "usda_food_name": "Poppy seeds"
                            }
                        ]
                    },
                    {
                        "food_name": "amaranth seeds",
                        "portion_quantity": 1,
                        "portion_type": "tablespoon",
                        "gram_weight": 9,
                        "usda_food_name": "Amaranth grain",
                        "ingredients": [
                            {
                                "ingredient_name": "amaranth seeds",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 9,
                                "usda_food_name": "Amaranth grain"
                            }
                        ]
                    },
                    {
                        "food_name": "nigella seeds",
                        "portion_quantity": 1,
                        "portion_type": "tablespoon",
                        "gram_weight": 7,
                        "usda_food_name": "Nigella seeds",
                        "ingredients": [
                            {
                                "ingredient_name": "nigella seeds",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 7,
                                "usda_food_name": "Nigella seeds"
                            }
                        ]
                    },
                    {
                        "food_name": "chia seeds",
                        "portion_quantity": 1,
                        "portion_type": "tablespoon",
                        "gram_weight": 12,
                        "usda_food_name": "Chia seeds",
                        "ingredients": [
                            {
                                "ingredient_name": "chia seeds",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 12,
                                "usda_food_name": "Chia seeds"
                            }
                        ]
                    }
                ]
            }
        ],
        "matched_entries": {
            "tuna sashimi": {
                "db_matched_item": "Fish, tuna, raw",
                "database": "survey",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 0.49,
                        "per_100_gram": 0.49
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 109.0,
                        "per_100_gram": 109.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 24.4,
                        "per_100_gram": 24.4
                    }
                },
                "micro_nutrients": {
                    "Alcohol, ethyl": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Water": {
                        "unit": "g",
                        "amount": 74.0,
                        "per_100_gram": 74.0
                    },
                    "Caffeine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Theobromine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 4.0,
                        "per_100_gram": 4.0
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 0.77,
                        "per_100_gram": 0.77
                    },
                    "Magnesium, Mg": {
                        "unit": "mg",
                        "amount": 35.0,
                        "per_100_gram": 35.0
                    },
                    "Phosphorus, P": {
                        "unit": "mg",
                        "amount": 278.0,
                        "per_100_gram": 278.0
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 441.0,
                        "per_100_gram": 441.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 45.0,
                        "per_100_gram": 45.0
                    },
                    "Zinc, Zn": {
                        "unit": "mg",
                        "amount": 0.37,
                        "per_100_gram": 0.37
                    },
                    "Copper, Cu": {
                        "unit": "mg",
                        "amount": 0.04,
                        "per_100_gram": 0.04
                    },
                    "Selenium, Se": {
                        "unit": "µg",
                        "amount": 90.6,
                        "per_100_gram": 90.6
                    },
                    "Retinol": {
                        "unit": "µg",
                        "amount": 18.0,
                        "per_100_gram": 18.0
                    },
                    "Vitamin A, RAE": {
                        "unit": "µg",
                        "amount": 18.0,
                        "per_100_gram": 18.0
                    },
                    "Carotene, beta": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Carotene, alpha": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin E (alpha-tocopherol)": {
                        "unit": "mg",
                        "amount": 0.24,
                        "per_100_gram": 0.24
                    },
                    "Vitamin D (D2 + D3)": {
                        "unit": "µg",
                        "amount": 1.7,
                        "per_100_gram": 1.7
                    },
                    "Cryptoxanthin, beta": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Lycopene": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Lutein + zeaxanthin": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin C, total ascorbic acid": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Thiamin": {
                        "unit": "mg",
                        "amount": 0.12,
                        "per_100_gram": 0.12
                    },
                    "Riboflavin": {
                        "unit": "mg",
                        "amount": 0.12,
                        "per_100_gram": 0.12
                    },
                    "Niacin": {
                        "unit": "mg",
                        "amount": 18.5,
                        "per_100_gram": 18.5
                    },
                    "Vitamin B-6": {
                        "unit": "mg",
                        "amount": 0.93,
                        "per_100_gram": 0.93
                    },
                    "Folate, total": {
                        "unit": "µg",
                        "amount": 2.0,
                        "per_100_gram": 2.0
                    },
                    "Vitamin B-12": {
                        "unit": "µg",
                        "amount": 2.08,
                        "per_100_gram": 2.08
                    },
                    "Choline, total": {
                        "unit": "mg",
                        "amount": 65.0,
                        "per_100_gram": 65.0
                    },
                    "Vitamin K (phylloquinone)": {
                        "unit": "µg",
                        "amount": 0.1,
                        "per_100_gram": 0.1
                    },
                    "Folic acid": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Folate, food": {
                        "unit": "µg",
                        "amount": 2.0,
                        "per_100_gram": 2.0
                    },
                    "Folate, DFE": {
                        "unit": "µg",
                        "amount": 2.0,
                        "per_100_gram": 2.0
                    },
                    "Vitamin E, added": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin B-12, added": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 39.0,
                        "per_100_gram": 39.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 0.17,
                        "per_100_gram": 0.17
                    },
                    "SFA 4:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 6:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 8:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 10:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 12:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 14:0": {
                        "unit": "g",
                        "amount": 0.01,
                        "per_100_gram": 0.01
                    },
                    "SFA 16:0": {
                        "unit": "g",
                        "amount": 0.11,
                        "per_100_gram": 0.11
                    },
                    "SFA 18:0": {
                        "unit": "g",
                        "amount": 0.05,
                        "per_100_gram": 0.05
                    },
                    "MUFA 18:1": {
                        "unit": "g",
                        "amount": 0.08,
                        "per_100_gram": 0.08
                    },
                    "PUFA 18:2": {
                        "unit": "g",
                        "amount": 0.02,
                        "per_100_gram": 0.02
                    },
                    "PUFA 18:3": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 20:4": {
                        "unit": "g",
                        "amount": 0.02,
                        "per_100_gram": 0.02
                    },
                    "PUFA 22:6 n-3 (DHA)": {
                        "unit": "g",
                        "amount": 0.09,
                        "per_100_gram": 0.09
                    },
                    "MUFA 16:1": {
                        "unit": "g",
                        "amount": 0.01,
                        "per_100_gram": 0.01
                    },
                    "PUFA 18:4": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 20:1": {
                        "unit": "g",
                        "amount": 0.01,
                        "per_100_gram": 0.01
                    },
                    "PUFA 20:5 n-3 (EPA)": {
                        "unit": "g",
                        "amount": 0.01,
                        "per_100_gram": 0.01
                    },
                    "MUFA 22:1": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 22:5 n-3 (DPA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total monounsaturated": {
                        "unit": "g",
                        "amount": 0.12,
                        "per_100_gram": 0.12
                    },
                    "Fatty acids, total polyunsaturated": {
                        "unit": "g",
                        "amount": 0.15,
                        "per_100_gram": 0.15
                    }
                },
                "ingredients": "Fish, tuna, fresh, yellowfin, raw",
                "nutrition_generation_time": null
            },
            "sesame seeds": {
                "db_matched_item": "Sesame seeds",
                "database": "survey",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 1.836,
                        "per_100_gram": 61.2
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 0.351,
                        "per_100_gram": 11.7
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 18.93,
                        "per_100_gram": 631.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 0.612,
                        "per_100_gram": 20.4
                    }
                },
                "micro_nutrients": {
                    "Alcohol, ethyl": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Water": {
                        "unit": "g",
                        "amount": 0.1125,
                        "per_100_gram": 3.75
                    },
                    "Caffeine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Theobromine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 0.0144,
                        "per_100_gram": 0.48
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 0.348,
                        "per_100_gram": 11.6
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 1.8,
                        "per_100_gram": 60.0
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 0.1908,
                        "per_100_gram": 6.36
                    },
                    "Magnesium, Mg": {
                        "unit": "mg",
                        "amount": 10.35,
                        "per_100_gram": 345.0
                    },
                    "Phosphorus, P": {
                        "unit": "mg",
                        "amount": 20.01,
                        "per_100_gram": 667.0
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 11.1,
                        "per_100_gram": 370.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 1.41,
                        "per_100_gram": 47.0
                    },
                    "Zinc, Zn": {
                        "unit": "mg",
                        "amount": 0.2019,
                        "per_100_gram": 6.73
                    },
                    "Copper, Cu": {
                        "unit": "mg",
                        "amount": 0.042,
                        "per_100_gram": 1.4
                    },
                    "Selenium, Se": {
                        "unit": "µg",
                        "amount": 1.032,
                        "per_100_gram": 34.4
                    },
                    "Retinol": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin A, RAE": {
                        "unit": "µg",
                        "amount": 0.09,
                        "per_100_gram": 3.0
                    },
                    "Carotene, beta": {
                        "unit": "µg",
                        "amount": 1.2,
                        "per_100_gram": 40.0
                    },
                    "Carotene, alpha": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin E (alpha-tocopherol)": {
                        "unit": "mg",
                        "amount": 0.0504,
                        "per_100_gram": 1.68
                    },
                    "Vitamin D (D2 + D3)": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cryptoxanthin, beta": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Lycopene": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Lutein + zeaxanthin": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin C, total ascorbic acid": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Thiamin": {
                        "unit": "mg",
                        "amount": 0.021,
                        "per_100_gram": 0.7
                    },
                    "Riboflavin": {
                        "unit": "mg",
                        "amount": 0.0027,
                        "per_100_gram": 0.09
                    },
                    "Niacin": {
                        "unit": "mg",
                        "amount": 0.174,
                        "per_100_gram": 5.8
                    },
                    "Vitamin B-6": {
                        "unit": "mg",
                        "amount": 0.012,
                        "per_100_gram": 0.4
                    },
                    "Folate, total": {
                        "unit": "µg",
                        "amount": 3.45,
                        "per_100_gram": 115.0
                    },
                    "Vitamin B-12": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Choline, total": {
                        "unit": "mg",
                        "amount": 0.768,
                        "per_100_gram": 25.6
                    },
                    "Vitamin K (phylloquinone)": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Folic acid": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Folate, food": {
                        "unit": "µg",
                        "amount": 3.45,
                        "per_100_gram": 115.0
                    },
                    "Folate, DFE": {
                        "unit": "µg",
                        "amount": 3.45,
                        "per_100_gram": 115.0
                    },
                    "Vitamin E, added": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin B-12, added": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 0.2718,
                        "per_100_gram": 9.06
                    },
                    "SFA 4:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 6:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 8:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 10:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 12:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 14:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 16:0": {
                        "unit": "g",
                        "amount": 0.1581,
                        "per_100_gram": 5.27
                    },
                    "SFA 18:0": {
                        "unit": "g",
                        "amount": 0.0993,
                        "per_100_gram": 3.31
                    },
                    "MUFA 18:1": {
                        "unit": "g",
                        "amount": 0.708,
                        "per_100_gram": 23.6
                    },
                    "PUFA 18:2": {
                        "unit": "g",
                        "amount": 0.756,
                        "per_100_gram": 25.2
                    },
                    "PUFA 18:3": {
                        "unit": "g",
                        "amount": 0.0078,
                        "per_100_gram": 0.26
                    },
                    "PUFA 20:4": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 22:6 n-3 (DHA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 16:1": {
                        "unit": "g",
                        "amount": 0.0033,
                        "per_100_gram": 0.11
                    },
                    "PUFA 18:4": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 20:1": {
                        "unit": "g",
                        "amount": 0.0036,
                        "per_100_gram": 0.12
                    },
                    "PUFA 20:5 n-3 (EPA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 22:1": {
                        "unit": "g",
                        "amount": 0.0021,
                        "per_100_gram": 0.07
                    },
                    "PUFA 22:5 n-3 (DPA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total monounsaturated": {
                        "unit": "g",
                        "amount": 0.717,
                        "per_100_gram": 23.9
                    },
                    "Fatty acids, total polyunsaturated": {
                        "unit": "g",
                        "amount": 0.765,
                        "per_100_gram": 25.5
                    }
                },
                "ingredients": "Seeds, sesame seed kernels, dried (decorticated)",
                "nutrition_generation_time": null
            },
            "red onion slices": {
                "db_matched_item": "Onions, red, raw",
                "database": "foundation",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 0.015,
                        "per_100_gram": 0.1
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 1.4895,
                        "per_100_gram": 9.93
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 6.6,
                        "per_100_gram": 44.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 0.141,
                        "per_100_gram": 0.94
                    }
                },
                "micro_nutrients": {
                    "Biotin": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fructose": {
                        "unit": "g",
                        "amount": 0.2685,
                        "per_100_gram": 1.79
                    },
                    "Glucose": {
                        "unit": "g",
                        "amount": 0.3435,
                        "per_100_gram": 2.29
                    },
                    "Lactose": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Maltose": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Sucrose": {
                        "unit": "g",
                        "amount": 0.252,
                        "per_100_gram": 1.68
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 0.33,
                        "per_100_gram": 2.2
                    },
                    "Iodine, I": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Total dietary fiber (AOAC 2011.25)": {
                        "unit": "g",
                        "amount": 0.5955,
                        "per_100_gram": 3.97
                    },
                    "Phosphorus, P": {
                        "unit": "mg",
                        "amount": 6.15,
                        "per_100_gram": 41.0
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 29.55,
                        "per_100_gram": 197.0
                    },
                    "Zinc, Zn": {
                        "unit": "mg",
                        "amount": 0.0255,
                        "per_100_gram": 0.17
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 2.55,
                        "per_100_gram": 17.0
                    },
                    "Copper, Cu": {
                        "unit": "mg",
                        "amount": 0.009,
                        "per_100_gram": 0.06
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 0.036,
                        "per_100_gram": 0.24
                    },
                    "Magnesium, Mg": {
                        "unit": "mg",
                        "amount": 1.71,
                        "per_100_gram": 11.4
                    },
                    "Manganese, Mn": {
                        "unit": "mg",
                        "amount": 0.018,
                        "per_100_gram": 0.12
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 0.15,
                        "per_100_gram": 1.0
                    },
                    "Selenium, Se": {
                        "unit": "µg",
                        "amount": 0.075,
                        "per_100_gram": 0.5
                    },
                    "Water": {
                        "unit": "g",
                        "amount": 13.29,
                        "per_100_gram": 88.6
                    },
                    "Ash": {
                        "unit": "g",
                        "amount": 0.0645,
                        "per_100_gram": 0.43
                    },
                    "Vitamin C, total ascorbic acid": {
                        "unit": "mg",
                        "amount": 1.215,
                        "per_100_gram": 8.1
                    },
                    "Sugars, Total": {
                        "unit": "g",
                        "amount": 0.864,
                        "per_100_gram": 5.76
                    }
                },
                "ingredients": "",
                "nutrition_generation_time": null
            },
            "sprouts": {
                "db_matched_item": "Bean sprouts, raw",
                "database": "survey",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 0.054,
                        "per_100_gram": 0.18
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 1.782,
                        "per_100_gram": 5.94
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 9.0,
                        "per_100_gram": 30.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 0.912,
                        "per_100_gram": 3.04
                    }
                },
                "micro_nutrients": {
                    "Alcohol, ethyl": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Water": {
                        "unit": "g",
                        "amount": 27.12,
                        "per_100_gram": 90.4
                    },
                    "Caffeine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Theobromine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 1.239,
                        "per_100_gram": 4.13
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 0.54,
                        "per_100_gram": 1.8
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 3.9,
                        "per_100_gram": 13.0
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 0.273,
                        "per_100_gram": 0.91
                    },
                    "Magnesium, Mg": {
                        "unit": "mg",
                        "amount": 6.3,
                        "per_100_gram": 21.0
                    },
                    "Phosphorus, P": {
                        "unit": "mg",
                        "amount": 16.2,
                        "per_100_gram": 54.0
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 44.7,
                        "per_100_gram": 149.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 1.8,
                        "per_100_gram": 6.0
                    },
                    "Zinc, Zn": {
                        "unit": "mg",
                        "amount": 0.123,
                        "per_100_gram": 0.41
                    },
                    "Copper, Cu": {
                        "unit": "mg",
                        "amount": 0.048,
                        "per_100_gram": 0.16
                    },
                    "Selenium, Se": {
                        "unit": "µg",
                        "amount": 0.18,
                        "per_100_gram": 0.6
                    },
                    "Retinol": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin A, RAE": {
                        "unit": "µg",
                        "amount": 0.3,
                        "per_100_gram": 1.0
                    },
                    "Carotene, beta": {
                        "unit": "µg",
                        "amount": 1.8,
                        "per_100_gram": 6.0
                    },
                    "Carotene, alpha": {
                        "unit": "µg",
                        "amount": 1.8,
                        "per_100_gram": 6.0
                    },
                    "Vitamin E (alpha-tocopherol)": {
                        "unit": "mg",
                        "amount": 0.03,
                        "per_100_gram": 0.1
                    },
                    "Vitamin D (D2 + D3)": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cryptoxanthin, beta": {
                        "unit": "µg",
                        "amount": 1.8,
                        "per_100_gram": 6.0
                    },
                    "Lycopene": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Lutein + zeaxanthin": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin C, total ascorbic acid": {
                        "unit": "mg",
                        "amount": 3.96,
                        "per_100_gram": 13.2
                    },
                    "Thiamin": {
                        "unit": "mg",
                        "amount": 0.024,
                        "per_100_gram": 0.08
                    },
                    "Riboflavin": {
                        "unit": "mg",
                        "amount": 0.036,
                        "per_100_gram": 0.12
                    },
                    "Niacin": {
                        "unit": "mg",
                        "amount": 0.225,
                        "per_100_gram": 0.75
                    },
                    "Vitamin B-6": {
                        "unit": "mg",
                        "amount": 0.027,
                        "per_100_gram": 0.09
                    },
                    "Folate, total": {
                        "unit": "µg",
                        "amount": 18.3,
                        "per_100_gram": 61.0
                    },
                    "Vitamin B-12": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Choline, total": {
                        "unit": "mg",
                        "amount": 4.32,
                        "per_100_gram": 14.4
                    },
                    "Vitamin K (phylloquinone)": {
                        "unit": "µg",
                        "amount": 9.9,
                        "per_100_gram": 33.0
                    },
                    "Folic acid": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Folate, food": {
                        "unit": "µg",
                        "amount": 18.3,
                        "per_100_gram": 61.0
                    },
                    "Folate, DFE": {
                        "unit": "µg",
                        "amount": 18.3,
                        "per_100_gram": 61.0
                    },
                    "Vitamin E, added": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin B-12, added": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 0.015,
                        "per_100_gram": 0.05
                    },
                    "SFA 4:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 6:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 8:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 10:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 12:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 14:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 16:0": {
                        "unit": "g",
                        "amount": 0.009,
                        "per_100_gram": 0.03
                    },
                    "SFA 18:0": {
                        "unit": "g",
                        "amount": 0.003,
                        "per_100_gram": 0.01
                    },
                    "MUFA 18:1": {
                        "unit": "g",
                        "amount": 0.006,
                        "per_100_gram": 0.02
                    },
                    "PUFA 18:2": {
                        "unit": "g",
                        "amount": 0.012,
                        "per_100_gram": 0.04
                    },
                    "PUFA 18:3": {
                        "unit": "g",
                        "amount": 0.006,
                        "per_100_gram": 0.02
                    },
                    "PUFA 20:4": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 22:6 n-3 (DHA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 16:1": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 18:4": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 20:1": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 20:5 n-3 (EPA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 22:1": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 22:5 n-3 (DPA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total monounsaturated": {
                        "unit": "g",
                        "amount": 0.006,
                        "per_100_gram": 0.02
                    },
                    "Fatty acids, total polyunsaturated": {
                        "unit": "g",
                        "amount": 0.018,
                        "per_100_gram": 0.06
                    }
                },
                "ingredients": "Mung beans, mature seeds, sprouted, raw",
                "nutrition_generation_time": null
            }
        },
        "nutrition_summary": {
            "macro_nutrients": {
                "Fat": {
                    "unit": "g",
                    "amount": 2.395
                },
                "Carbohydrate": {
                    "unit": "g",
                    "amount": 3.6225
                },
                "calories": {
                    "unit": "kcal",
                    "amount": 143.53
                },
                "Protein": {
                    "unit": "g",
                    "amount": 26.065
                }
            },
            "micro_nutrients": {
                "Alcohol, ethyl": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Water": {
                    "unit": "g",
                    "amount": 114.5225
                },
                "Caffeine": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Theobromine": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Total Sugars": {
                    "unit": "g",
                    "amount": 1.2534
                },
                "Fiber, total dietary": {
                    "unit": "g",
                    "amount": 1.218
                },
                "Calcium, Ca": {
                    "unit": "mg",
                    "amount": 12.25
                },
                "Iron, Fe": {
                    "unit": "mg",
                    "amount": 1.2698
                },
                "Magnesium, Mg": {
                    "unit": "mg",
                    "amount": 53.36
                },
                "Phosphorus, P": {
                    "unit": "mg",
                    "amount": 320.36
                },
                "Potassium, K": {
                    "unit": "mg",
                    "amount": 526.35
                },
                "Sodium, Na": {
                    "unit": "mg",
                    "amount": 48.36
                },
                "Zinc, Zn": {
                    "unit": "mg",
                    "amount": 0.7204
                },
                "Copper, Cu": {
                    "unit": "mg",
                    "amount": 0.139
                },
                "Selenium, Se": {
                    "unit": "µg",
                    "amount": 91.887
                },
                "Retinol": {
                    "unit": "µg",
                    "amount": 18.0
                },
                "Vitamin A, RAE": {
                    "unit": "µg",
                    "amount": 18.39
                },
                "Carotene, beta": {
                    "unit": "µg",
                    "amount": 3.0
                },
                "Carotene, alpha": {
                    "unit": "µg",
                    "amount": 1.8
                },
                "Vitamin E (alpha-tocopherol)": {
                    "unit": "mg",
                    "amount": 0.3204
                },
                "Vitamin D (D2 + D3)": {
                    "unit": "µg",
                    "amount": 1.7
                },
                "Cryptoxanthin, beta": {
                    "unit": "µg",
                    "amount": 1.8
                },
                "Lycopene": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Lutein + zeaxanthin": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Vitamin C, total ascorbic acid": {
                    "unit": "mg",
                    "amount": 5.175
                },
                "Thiamin": {
                    "unit": "mg",
                    "amount": 0.165
                },
                "Riboflavin": {
                    "unit": "mg",
                    "amount": 0.1587
                },
                "Niacin": {
                    "unit": "mg",
                    "amount": 18.899
                },
                "Vitamin B-6": {
                    "unit": "mg",
                    "amount": 0.969
                },
                "Folate, total": {
                    "unit": "µg",
                    "amount": 23.75
                },
                "Vitamin B-12": {
                    "unit": "µg",
                    "amount": 2.08
                },
                "Choline, total": {
                    "unit": "mg",
                    "amount": 70.088
                },
                "Vitamin K (phylloquinone)": {
                    "unit": "µg",
                    "amount": 10.0
                },
                "Folic acid": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Folate, food": {
                    "unit": "µg",
                    "amount": 23.75
                },
                "Folate, DFE": {
                    "unit": "µg",
                    "amount": 23.75
                },
                "Vitamin E, added": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Vitamin B-12, added": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Cholesterol": {
                    "unit": "mg",
                    "amount": 39.0
                },
                "Fatty acids, total saturated": {
                    "unit": "g",
                    "amount": 0.4568
                },
                "SFA 4:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 6:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 8:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 10:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 12:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 14:0": {
                    "unit": "g",
                    "amount": 0.01
                },
                "SFA 16:0": {
                    "unit": "g",
                    "amount": 0.2771
                },
                "SFA 18:0": {
                    "unit": "g",
                    "amount": 0.1523
                },
                "MUFA 18:1": {
                    "unit": "g",
                    "amount": 0.794
                },
                "PUFA 18:2": {
                    "unit": "g",
                    "amount": 0.788
                },
                "PUFA 18:3": {
                    "unit": "g",
                    "amount": 0.0138
                },
                "PUFA 20:4": {
                    "unit": "g",
                    "amount": 0.02
                },
                "PUFA 22:6 n-3 (DHA)": {
                    "unit": "g",
                    "amount": 0.09
                },
                "MUFA 16:1": {
                    "unit": "g",
                    "amount": 0.0133
                },
                "PUFA 18:4": {
                    "unit": "g",
                    "amount": 0.0
                },
                "MUFA 20:1": {
                    "unit": "g",
                    "amount": 0.0136
                },
                "PUFA 20:5 n-3 (EPA)": {
                    "unit": "g",
                    "amount": 0.01
                },
                "MUFA 22:1": {
                    "unit": "g",
                    "amount": 0.0021
                },
                "PUFA 22:5 n-3 (DPA)": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Fatty acids, total monounsaturated": {
                    "unit": "g",
                    "amount": 0.843
                },
                "Fatty acids, total polyunsaturated": {
                    "unit": "g",
                    "amount": 0.933
                },
                "Biotin": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Fructose": {
                    "unit": "g",
                    "amount": 0.2685
                },
                "Glucose": {
                    "unit": "g",
                    "amount": 0.3435
                },
                "Lactose": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Maltose": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Sucrose": {
                    "unit": "g",
                    "amount": 0.252
                },
                "Iodine, I": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Total dietary fiber (AOAC 2011.25)": {
                    "unit": "g",
                    "amount": 0.5955
                },
                "Manganese, Mn": {
                    "unit": "mg",
                    "amount": 0.018
                },
                "Ash": {
                    "unit": "g",
                    "amount": 0.0645
                },
                "Sugars, Total": {
                    "unit": "g",
                    "amount": 0.864
                }
            }
        }
    },
    "image_processing_time": 10.634545803000947,
    "search_time": 2.6241978329999256,
    "summary_time": 0.0021881599986954825
},
{
    "summary": {
        "identified_foods": [
            {
                "food_name": "chocolate mousse cake",
                "portion_type": "slice",
                "portion_quantity": 1,
                "gram_weight": 120,
                "ingredients": [
                    {
                        "ingredient_name": "chocolate mousse",
                        "portion_type": "slice",
                        "portion_quantity": 1,
                        "gram_weight": 120
                    },
                    {
                        "ingredient_name": "chocolate glaze",
                        "portion_type": "tablespoon",
                        "portion_quantity": 1,
                        "gram_weight": 15
                    },
                    {
                        "ingredient_name": "hazelnut",
                        "portion_type": "piece",
                        "portion_quantity": 5,
                        "gram_weight": 10
                    },
                    {
                        "ingredient_name": "chocolate ice cream",
                        "portion_type": "scoop",
                        "portion_quantity": 1,
                        "gram_weight": 60
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "chocolate lava cake",
                        "portion_quantity": 1,
                        "portion_type": "slice",
                        "gram_weight": 120,
                        "usda_food_name": "Chocolate lava cake",
                        "ingredients": [
                            {
                                "ingredient_name": "Chocolate",
                                "portion_type": "gram",
                                "portion_quantity": 50,
                                "gram_weight": 50
                            },
                            {
                                "ingredient_name": "Butter",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20
                            },
                            {
                                "ingredient_name": "Sugar",
                                "portion_type": "gram",
                                "portion_quantity": 30,
                                "gram_weight": 30
                            },
                            {
                                "ingredient_name": "Egg",
                                "portion_type": "piece",
                                "portion_quantity": 1,
                                "gram_weight": 50
                            }
                        ]
                    },
                    {
                        "food_name": "chocolate ganache tart",
                        "portion_quantity": 1,
                        "portion_type": "slice",
                        "gram_weight": 130,
                        "usda_food_name": "Chocolate ganache tart",
                        "ingredients": [
                            {
                                "ingredient_name": "Chocolate",
                                "portion_type": "gram",
                                "portion_quantity": 60,
                                "gram_weight": 60
                            },
                            {
                                "ingredient_name": "Cream",
                                "portion_type": "gram",
                                "portion_quantity": 40,
                                "gram_weight": 40
                            },
                            {
                                "ingredient_name": "Butter",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20
                            },
                            {
                                "ingredient_name": "Pastry crust",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            }
                        ]
                    },
                    {
                        "food_name": "chocolate cheesecake",
                        "portion_quantity": 1,
                        "portion_type": "slice",
                        "gram_weight": 140,
                        "usda_food_name": "Chocolate cheesecake",
                        "ingredients": [
                            {
                                "ingredient_name": "Cream cheese",
                                "portion_type": "gram",
                                "portion_quantity": 70,
                                "gram_weight": 70
                            },
                            {
                                "ingredient_name": "Chocolate",
                                "portion_type": "gram",
                                "portion_quantity": 40,
                                "gram_weight": 40
                            },
                            {
                                "ingredient_name": "Sugar",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20
                            },
                            {
                                "ingredient_name": "Graham cracker crust",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            }
                        ]
                    },
                    {
                        "food_name": "chocolate fudge brownie",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 110,
                        "usda_food_name": "Chocolate fudge brownie",
                        "ingredients": [
                            {
                                "ingredient_name": "Chocolate",
                                "portion_type": "gram",
                                "portion_quantity": 50,
                                "gram_weight": 50
                            },
                            {
                                "ingredient_name": "Butter",
                                "portion_type": "gram",
                                "portion_quantity": 30,
                                "gram_weight": 30
                            },
                            {
                                "ingredient_name": "Sugar",
                                "portion_type": "gram",
                                "portion_quantity": 30,
                                "gram_weight": 30
                            },
                            {
                                "ingredient_name": "Flour",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20
                            }
                        ]
                    },
                    {
                        "food_name": "chocolate mousse cup",
                        "portion_quantity": 1,
                        "portion_type": "serving",
                        "gram_weight": 100,
                        "usda_food_name": "Chocolate mousse",
                        "ingredients": [
                            {
                                "ingredient_name": "Chocolate",
                                "portion_type": "gram",
                                "portion_quantity": 50,
                                "gram_weight": 50
                            },
                            {
                                "ingredient_name": "Cream",
                                "portion_type": "gram",
                                "portion_quantity": 40,
                                "gram_weight": 40
                            },
                            {
                                "ingredient_name": "Egg white",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            }
                        ]
                    }
                ]
            },
            {
                "food_name": "caramel sauce",
                "portion_type": "tablespoon",
                "portion_quantity": 1,
                "gram_weight": 20,
                "ingredients": [
                    {
                        "ingredient_name": "caramel",
                        "portion_type": "teaspoon",
                        "portion_quantity": 2,
                        "gram_weight": 12
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "butterscotch sauce",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 40,
                        "usda_food_name": "Butterscotch Sauce",
                        "ingredients": [
                            {
                                "ingredient_name": "brown sugar",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20
                            },
                            {
                                "ingredient_name": "butter",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            },
                            {
                                "ingredient_name": "cream",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            }
                        ]
                    },
                    {
                        "food_name": "dulce de leche",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 40,
                        "usda_food_name": "Dulce de Leche",
                        "ingredients": [
                            {
                                "ingredient_name": "milk",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20
                            },
                            {
                                "ingredient_name": "sugar",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15
                            },
                            {
                                "ingredient_name": "vanilla",
                                "portion_type": "gram",
                                "portion_quantity": 5,
                                "gram_weight": 5
                            }
                        ]
                    },
                    {
                        "food_name": "maple syrup",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 40,
                        "usda_food_name": "Maple Syrup",
                        "ingredients": [
                            {
                                "ingredient_name": "maple sap",
                                "portion_type": "gram",
                                "portion_quantity": 40,
                                "gram_weight": 40
                            }
                        ]
                    },
                    {
                        "food_name": "honey",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 42,
                        "usda_food_name": "Honey",
                        "ingredients": [
                            {
                                "ingredient_name": "honey",
                                "portion_type": "gram",
                                "portion_quantity": 42,
                                "gram_weight": 42
                            }
                        ]
                    },
                    {
                        "food_name": "chocolate syrup",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 40,
                        "usda_food_name": "Chocolate Syrup",
                        "ingredients": [
                            {
                                "ingredient_name": "sugar",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20
                            },
                            {
                                "ingredient_name": "cocoa",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            },
                            {
                                "ingredient_name": "water",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            }
                        ]
                    }
                ]
            },
            {
                "food_name": "chocolate sauce",
                "portion_type": "tablespoon",
                "portion_quantity": 2,
                "gram_weight": 30,
                "ingredients": [
                    {
                        "ingredient_name": "chocolate",
                        "portion_type": "gram",
                        "portion_quantity": 30,
                        "gram_weight": 30,
                        "usda_food_name": "Chocolate, dark, 70-85% cacao solids"
                    },
                    {
                        "ingredient_name": "sugar",
                        "portion_type": "gram",
                        "portion_quantity": 10,
                        "gram_weight": 10
                    },
                    {
                        "ingredient_name": "cocoa powder",
                        "portion_type": "gram",
                        "portion_quantity": 5,
                        "gram_weight": 5
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "caramel sauce",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 40,
                        "usda_food_name": "Caramel Sauce",
                        "ingredients": [
                            {
                                "ingredient_name": "Sugar",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20
                            },
                            {
                                "ingredient_name": "Butter",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            },
                            {
                                "ingredient_name": "Cream",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            }
                        ]
                    },
                    {
                        "food_name": "molasses",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 40,
                        "usda_food_name": "Molasses",
                        "ingredients": [
                            {
                                "ingredient_name": "Molasses",
                                "portion_type": "gram",
                                "portion_quantity": 40,
                                "gram_weight": 40
                            }
                        ]
                    },
                    {
                        "food_name": "dark chocolate ganache",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 40,
                        "usda_food_name": "Chocolate Ganache",
                        "ingredients": [
                            {
                                "ingredient_name": "Dark Chocolate",
                                "portion_type": "gram",
                                "portion_quantity": 30,
                                "gram_weight": 30
                            },
                            {
                                "ingredient_name": "Heavy Cream",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            }
                        ]
                    },
                    {
                        "food_name": "chocolate syrup",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 40,
                        "usda_food_name": "Chocolate Syrup",
                        "ingredients": [
                            {
                                "ingredient_name": "Sugar",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20
                            },
                            {
                                "ingredient_name": "Cocoa",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            },
                            {
                                "ingredient_name": "Water",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            }
                        ]
                    },
                    {
                        "food_name": "butterscotch sauce",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 40,
                        "usda_food_name": "Butterscotch Sauce",
                        "ingredients": [
                            {
                                "ingredient_name": "Brown Sugar",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20
                            },
                            {
                                "ingredient_name": "Butter",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            },
                            {
                                "ingredient_name": "Cream",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            }
                        ]
                    }
                ]
            },
            {
                "food_name": "hazelnuts",
                "portion_type": "gram",
                "portion_quantity": 5,
                "gram_weight": 5,
                "ingredients": [],
                "alternatives": [
                    {
                        "food_name": "almonds",
                        "portion_quantity": 15,
                        "portion_type": "gram",
                        "gram_weight": 15,
                        "usda_food_name": "Almonds",
                        "ingredients": [
                            {
                                "ingredient_name": "Almond",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15,
                                "usda_food_name": "Almonds"
                            }
                        ]
                    },
                    {
                        "food_name": "pecans",
                        "portion_quantity": 15,
                        "portion_type": "gram",
                        "gram_weight": 15,
                        "usda_food_name": "Pecans",
                        "ingredients": [
                            {
                                "ingredient_name": "Pecan",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15,
                                "usda_food_name": "Pecans"
                            }
                        ]
                    },
                    {
                        "food_name": "cashews",
                        "portion_quantity": 15,
                        "portion_type": "gram",
                        "gram_weight": 15,
                        "usda_food_name": "Cashews",
                        "ingredients": [
                            {
                                "ingredient_name": "Cashew",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15,
                                "usda_food_name": "Cashews"
                            }
                        ]
                    },
                    {
                        "food_name": "macadamia nuts",
                        "portion_quantity": 15,
                        "portion_type": "gram",
                        "gram_weight": 15,
                        "usda_food_name": "Macadamia nuts",
                        "ingredients": [
                            {
                                "ingredient_name": "Macadamia nut",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15,
                                "usda_food_name": "Macadamia nuts"
                            }
                        ]
                    },
                    {
                        "food_name": "pine nuts",
                        "portion_quantity": 15,
                        "portion_type": "gram",
                        "gram_weight": 15,
                        "usda_food_name": "Pine nuts",
                        "ingredients": [
                            {
                                "ingredient_name": "Pine nut",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15,
                                "usda_food_name": "Pine nuts"
                            }
                        ]
                    }
                ]
            },
            {
                "food_name": "coffee ice cream scoop",
                "portion_type": "piece",
                "portion_quantity": 1,
                "gram_weight": 66,
                "usda_food_name": "Ice cream, coffee",
                "ingredients": [
                    {
                        "ingredient_name": "coffee ice cream",
                        "portion_type": "piece",
                        "portion_quantity": 1,
                        "gram_weight": 65,
                        "usda_food_name": "Ice cream, coffee"
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "chocolate ice cream scoop",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 66,
                        "usda_food_name": "Ice cream, chocolate",
                        "ingredients": [
                            {
                                "ingredient_name": "Milk",
                                "portion_type": "gram",
                                "portion_quantity": 40,
                                "gram_weight": 40
                            },
                            {
                                "ingredient_name": "Sugar",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15
                            },
                            {
                                "ingredient_name": "Cocoa",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            },
                            {
                                "ingredient_name": "Cream",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20
                            }
                        ]
                    },
                    {
                        "food_name": "mocha ice cream scoop",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 65,
                        "usda_food_name": "Ice cream, coffee and chocolate flavored",
                        "ingredients": [
                            {
                                "ingredient_name": "Milk",
                                "portion_type": "gram",
                                "portion_quantity": 35,
                                "gram_weight": 35
                            },
                            {
                                "ingredient_name": "Sugar",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15
                            },
                            {
                                "ingredient_name": "Coffee",
                                "portion_type": "gram",
                                "portion_quantity": 8,
                                "gram_weight": 8
                            },
                            {
                                "ingredient_name": "Cocoa",
                                "portion_type": "gram",
                                "portion_quantity": 7,
                                "gram_weight": 7
                            },
                            {
                                "ingredient_name": "Cream",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20
                            }
                        ]
                    },
                    {
                        "food_name": "hazelnut ice cream scoop",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 70,
                        "usda_food_name": "Ice cream, hazelnut",
                        "ingredients": [
                            {
                                "ingredient_name": "Milk",
                                "portion_type": "gram",
                                "portion_quantity": 40,
                                "gram_weight": 40
                            },
                            {
                                "ingredient_name": "Sugar",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15
                            },
                            {
                                "ingredient_name": "Hazelnut",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            },
                            {
                                "ingredient_name": "Cream",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20
                            }
                        ]
                    },
                    {
                        "food_name": "caramel ice cream scoop",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 65,
                        "usda_food_name": "Ice cream, caramel",
                        "ingredients": [
                            {
                                "ingredient_name": "Milk",
                                "portion_type": "gram",
                                "portion_quantity": 40,
                                "gram_weight": 40
                            },
                            {
                                "ingredient_name": "Sugar",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15
                            },
                            {
                                "ingredient_name": "Caramel",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            },
                            {
                                "ingredient_name": "Cream",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20
                            }
                        ]
                    },
                    {
                        "food_name": "vanilla ice cream scoop",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 65,
                        "usda_food_name": "Ice cream, vanilla",
                        "ingredients": [
                            {
                                "ingredient_name": "Milk",
                                "portion_type": "gram",
                                "portion_quantity": 40,
                                "gram_weight": 40
                            },
                            {
                                "ingredient_name": "Sugar",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15
                            },
                            {
                                "ingredient_name": "Vanilla",
                                "portion_type": "gram",
                                "portion_quantity": 5,
                                "gram_weight": 5
                            },
                            {
                                "ingredient_name": "Cream",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20
                            }
                        ]
                    }
                ]
            }
        ],
        "matched_entries": {
            "chocolate mousse cake": {
                "db_matched_item": "CHOCOLATE MOUSSE CAKE, CHOCOLATE",
                "database": "branded",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 24.24,
                        "per_100_gram": 20.2
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 34.44,
                        "per_100_gram": 28.7
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 382.8,
                        "per_100_gram": 319.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 6.384,
                        "per_100_gram": 5.32
                    }
                },
                "micro_nutrients": {
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 21.72,
                        "per_100_gram": 18.1
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 2.52,
                        "per_100_gram": 2.1
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 63.6,
                        "per_100_gram": 53.0
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 4.728,
                        "per_100_gram": 3.94
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 396.0,
                        "per_100_gram": 330.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 38.4,
                        "per_100_gram": 32.0
                    },
                    "Vitamin D (D2 + D3), International Units": {
                        "unit": "IU",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Sugars, added": {
                        "unit": "g",
                        "amount": 15.36,
                        "per_100_gram": 12.8
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 51.6,
                        "per_100_gram": 43.0
                    },
                    "Fatty acids, total trans": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 14.04,
                        "per_100_gram": 11.7
                    }
                },
                "ingredients": "CREAM, SUGAR, WATER, CHOCOLATE (SUGAR CHOCOLATE LIQUOR, COCOA BUTTER, CLARIFIED BUTTER, REDUCED FAT COCOA, SOY LECITHIN), WHEAT FLOUR, WHOLE EGG, REDUCED FAT COCOA, MARGARINE (VEGETABLE FATS [PALM, COCONUT], WATER, CANOLA OIL, MONO- AND DIGLYCERIDES OF FATTY ACIDS, SUNFLOWER LECITHIN, CITRIC ACID [PRESERVATIVE]), WHEAT STARCH, CHOCOLATE DECORATION (SUGAR, COCOA BUTTER, CHOCOLATE LIQUOR, DRY WHOLE MILK, SWEET DRIED WHEY, SOY LECITHIN, NATURAL VANILLA FLAVOR), GELATIN (BEEF), GLUCOSE-FRUCTOSE SYRUP, MONOAND DIGLYCERIDES OF FATTY ACIDS, POLYGLYCEROL ESTERS OF FATTY ACIDS, DRIED APRICOTS, DEXTROSE, SALT, PECTINS, CITRIC ACID (PRESERVATIVE), POTASSIUM CITRATE.",
                "nutrition_generation_time": null
            },
            "hazelnuts": {
                "db_matched_item": "Hazelnuts",
                "database": "survey",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 3.04,
                        "per_100_gram": 60.8
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 31.4,
                        "per_100_gram": 628.0
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 0.835,
                        "per_100_gram": 16.7
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 0.75,
                        "per_100_gram": 15.0
                    }
                },
                "micro_nutrients": {
                    "Alcohol, ethyl": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Water": {
                        "unit": "g",
                        "amount": 0.2655,
                        "per_100_gram": 5.31
                    },
                    "Caffeine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Theobromine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 0.217,
                        "per_100_gram": 4.34
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 0.485,
                        "per_100_gram": 9.7
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 5.7,
                        "per_100_gram": 114.0
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 0.235,
                        "per_100_gram": 4.7
                    },
                    "Magnesium, Mg": {
                        "unit": "mg",
                        "amount": 8.15,
                        "per_100_gram": 163.0
                    },
                    "Phosphorus, P": {
                        "unit": "mg",
                        "amount": 14.5,
                        "per_100_gram": 290.0
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 34.0,
                        "per_100_gram": 680.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Zinc, Zn": {
                        "unit": "mg",
                        "amount": 0.1225,
                        "per_100_gram": 2.45
                    },
                    "Copper, Cu": {
                        "unit": "mg",
                        "amount": 0.086,
                        "per_100_gram": 1.72
                    },
                    "Selenium, Se": {
                        "unit": "µg",
                        "amount": 0.12,
                        "per_100_gram": 2.4
                    },
                    "Retinol": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin A, RAE": {
                        "unit": "µg",
                        "amount": 0.05,
                        "per_100_gram": 1.0
                    },
                    "Carotene, beta": {
                        "unit": "µg",
                        "amount": 0.55,
                        "per_100_gram": 11.0
                    },
                    "Carotene, alpha": {
                        "unit": "µg",
                        "amount": 0.15,
                        "per_100_gram": 3.0
                    },
                    "Vitamin E (alpha-tocopherol)": {
                        "unit": "mg",
                        "amount": 0.75,
                        "per_100_gram": 15.0
                    },
                    "Vitamin D (D2 + D3)": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cryptoxanthin, beta": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Lycopene": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Lutein + zeaxanthin": {
                        "unit": "µg",
                        "amount": 4.6,
                        "per_100_gram": 92.0
                    },
                    "Vitamin C, total ascorbic acid": {
                        "unit": "mg",
                        "amount": 0.315,
                        "per_100_gram": 6.3
                    },
                    "Thiamin": {
                        "unit": "mg",
                        "amount": 0.032,
                        "per_100_gram": 0.64
                    },
                    "Riboflavin": {
                        "unit": "mg",
                        "amount": 0.0055,
                        "per_100_gram": 0.11
                    },
                    "Niacin": {
                        "unit": "mg",
                        "amount": 0.09,
                        "per_100_gram": 1.8
                    },
                    "Vitamin B-6": {
                        "unit": "mg",
                        "amount": 0.028,
                        "per_100_gram": 0.56
                    },
                    "Folate, total": {
                        "unit": "µg",
                        "amount": 5.65,
                        "per_100_gram": 113.0
                    },
                    "Vitamin B-12": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Choline, total": {
                        "unit": "mg",
                        "amount": 2.28,
                        "per_100_gram": 45.6
                    },
                    "Vitamin K (phylloquinone)": {
                        "unit": "µg",
                        "amount": 0.71,
                        "per_100_gram": 14.2
                    },
                    "Folic acid": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Folate, food": {
                        "unit": "µg",
                        "amount": 5.65,
                        "per_100_gram": 113.0
                    },
                    "Folate, DFE": {
                        "unit": "µg",
                        "amount": 5.65,
                        "per_100_gram": 113.0
                    },
                    "Vitamin E, added": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin B-12, added": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 0.223,
                        "per_100_gram": 4.46
                    },
                    "SFA 4:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 6:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 8:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 10:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 12:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 14:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 16:0": {
                        "unit": "g",
                        "amount": 0.155,
                        "per_100_gram": 3.1
                    },
                    "SFA 18:0": {
                        "unit": "g",
                        "amount": 0.063,
                        "per_100_gram": 1.26
                    },
                    "MUFA 18:1": {
                        "unit": "g",
                        "amount": 2.27,
                        "per_100_gram": 45.4
                    },
                    "PUFA 18:2": {
                        "unit": "g",
                        "amount": 0.3915,
                        "per_100_gram": 7.83
                    },
                    "PUFA 18:3": {
                        "unit": "g",
                        "amount": 0.0045,
                        "per_100_gram": 0.09
                    },
                    "PUFA 20:4": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 22:6 n-3 (DHA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 16:1": {
                        "unit": "g",
                        "amount": 0.006,
                        "per_100_gram": 0.12
                    },
                    "PUFA 18:4": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 20:1": {
                        "unit": "g",
                        "amount": 0.0065,
                        "per_100_gram": 0.13
                    },
                    "PUFA 20:5 n-3 (EPA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 22:1": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 22:5 n-3 (DPA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total monounsaturated": {
                        "unit": "g",
                        "amount": 2.285,
                        "per_100_gram": 45.7
                    },
                    "Fatty acids, total polyunsaturated": {
                        "unit": "g",
                        "amount": 0.396,
                        "per_100_gram": 7.92
                    }
                },
                "ingredients": "Nuts, hazelnuts or filberts",
                "nutrition_generation_time": null
            },
            "coffee ice cream scoop": {
                "db_matched_item": "COFFEE ICE CREAM, COFFEE",
                "database": "branded",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 6.1908,
                        "per_100_gram": 9.38
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 13.398,
                        "per_100_gram": 20.3
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 82.5,
                        "per_100_gram": 125.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 5.1546,
                        "per_100_gram": 7.81
                    }
                },
                "micro_nutrients": {
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 2.0592,
                        "per_100_gram": 3.12
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 51.48,
                        "per_100_gram": 78.0
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 0.1056,
                        "per_100_gram": 0.16
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 82.5,
                        "per_100_gram": 125.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 77.22,
                        "per_100_gram": 117.0
                    },
                    "Vitamin D (D2 + D3), International Units": {
                        "unit": "IU",
                        "amount": 3.96,
                        "per_100_gram": 6.0
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 20.46,
                        "per_100_gram": 31.0
                    },
                    "Fatty acids, total trans": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 3.6102,
                        "per_100_gram": 5.47
                    }
                },
                "ingredients": "MILK, SUGAR (ALLULOSE), CREAM, WHOLE MILK PROTEIN, COFFEE, SALT, SUNFLOWER LECITHIN, CAROB BEAN GUM",
                "nutrition_generation_time": null
            },
            "caramel sauce": {
                "db_matched_item": "CARAMEL SAUCE, CARAMEL",
                "database": "branded",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 6.0,
                        "per_100_gram": 30.0
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 9.34,
                        "per_100_gram": 46.7
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 86.6,
                        "per_100_gram": 433.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    }
                },
                "micro_nutrients": {
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 8.0,
                        "per_100_gram": 40.0
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 1.34,
                        "per_100_gram": 6.7
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 23.4,
                        "per_100_gram": 117.0
                    },
                    "Vitamin D (D2 + D3), International Units": {
                        "unit": "IU",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Sugars, added": {
                        "unit": "g",
                        "amount": 8.0,
                        "per_100_gram": 40.0
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 16.6,
                        "per_100_gram": 83.0
                    },
                    "Fatty acids, total trans": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 3.34,
                        "per_100_gram": 16.7
                    }
                },
                "ingredients": "CREAM, CANE SUGAR, TAPIOCA SYRUP, BUTTER (CREAM, SALT), VANILLA EXTRACT, SEA SALT.",
                "nutrition_generation_time": null
            },
            "chocolate sauce": {
                "db_matched_item": "chocolate sauce",
                "database": "openai",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 6.0,
                        "per_100_gram": 20.0
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 25.0,
                        "per_100_gram": 83.33
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 2.0,
                        "per_100_gram": 6.67
                    },
                    "Calories": {
                        "unit": "kcal",
                        "amount": 160.0,
                        "per_100_gram": 533.33
                    }
                },
                "micro_nutrients": [
                    {
                        "Water": {
                            "unit": "g",
                            "amount": 1.0,
                            "per_100_gram": 3.33
                        }
                    },
                    {
                        "Alcohol (ethyl)": {
                            "unit": "g",
                            "amount": 0.0,
                            "per_100_gram": 0.0
                        }
                    },
                    {
                        "Fiber": {
                            "unit": "g",
                            "amount": 3.0,
                            "per_100_gram": 10.0
                        }
                    },
                    {
                        "Sugar": {
                            "unit": "g",
                            "amount": 20.0,
                            "per_100_gram": 66.67
                        }
                    },
                    {
                        "Calcium": {
                            "unit": "mg",
                            "amount": 40.0,
                            "per_100_gram": 133.33
                        }
                    },
                    {
                        "Iron": {
                            "unit": "mg",
                            "amount": 2.0,
                            "per_100_gram": 6.67
                        }
                    },
                    {
                        "Potassium": {
                            "unit": "mg",
                            "amount": 200.0,
                            "per_100_gram": 666.67
                        }
                    }
                ],
                "ingredients": "chocolate, sugar, cocoa powder",
                "nutrition_generation_time": 2.956281164999382
            }
        },
        "nutrition_summary": {
            "macro_nutrients": {
                "Fat": {
                    "unit": "g",
                    "amount": 39.4708
                },
                "Carbohydrate": {
                    "unit": "g",
                    "amount": 58.013
                },
                "calories": {
                    "unit": "kcal",
                    "amount": 583.3
                },
                "Protein": {
                    "unit": "g",
                    "amount": 12.2886
                }
            },
            "micro_nutrients": {
                "Total Sugars": {
                    "unit": "g",
                    "amount": 31.9962
                },
                "Fiber, total dietary": {
                    "unit": "g",
                    "amount": 4.345
                },
                "Calcium, Ca": {
                    "unit": "mg",
                    "amount": 120.78
                },
                "Iron, Fe": {
                    "unit": "mg",
                    "amount": 5.0686
                },
                "Potassium, K": {
                    "unit": "mg",
                    "amount": 512.5
                },
                "Sodium, Na": {
                    "unit": "mg",
                    "amount": 139.02
                },
                "Vitamin D (D2 + D3), International Units": {
                    "unit": "IU",
                    "amount": 0.0
                },
                "Sugars, added": {
                    "unit": "g",
                    "amount": 23.36
                },
                "Cholesterol": {
                    "unit": "mg",
                    "amount": 88.66
                },
                "Fatty acids, total trans": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Fatty acids, total saturated": {
                    "unit": "g",
                    "amount": 21.2132
                },
                "Alcohol, ethyl": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Water": {
                    "unit": "g",
                    "amount": 0.2655
                },
                "Caffeine": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Theobromine": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Magnesium, Mg": {
                    "unit": "mg",
                    "amount": 8.15
                },
                "Phosphorus, P": {
                    "unit": "mg",
                    "amount": 14.5
                },
                "Zinc, Zn": {
                    "unit": "mg",
                    "amount": 0.1225
                },
                "Copper, Cu": {
                    "unit": "mg",
                    "amount": 0.086
                },
                "Selenium, Se": {
                    "unit": "µg",
                    "amount": 0.12
                },
                "Retinol": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Vitamin A, RAE": {
                    "unit": "µg",
                    "amount": 0.05
                },
                "Carotene, beta": {
                    "unit": "µg",
                    "amount": 0.55
                },
                "Carotene, alpha": {
                    "unit": "µg",
                    "amount": 0.15
                },
                "Vitamin E (alpha-tocopherol)": {
                    "unit": "mg",
                    "amount": 0.75
                },
                "Vitamin D (D2 + D3)": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Cryptoxanthin, beta": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Lycopene": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Lutein + zeaxanthin": {
                    "unit": "µg",
                    "amount": 4.6
                },
                "Vitamin C, total ascorbic acid": {
                    "unit": "mg",
                    "amount": 0.315
                },
                "Thiamin": {
                    "unit": "mg",
                    "amount": 0.032
                },
                "Riboflavin": {
                    "unit": "mg",
                    "amount": 0.0055
                },
                "Niacin": {
                    "unit": "mg",
                    "amount": 0.09
                },
                "Vitamin B-6": {
                    "unit": "mg",
                    "amount": 0.028
                },
                "Folate, total": {
                    "unit": "µg",
                    "amount": 5.65
                },
                "Vitamin B-12": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Choline, total": {
                    "unit": "mg",
                    "amount": 2.28
                },
                "Vitamin K (phylloquinone)": {
                    "unit": "µg",
                    "amount": 0.71
                },
                "Folic acid": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Folate, food": {
                    "unit": "µg",
                    "amount": 5.65
                },
                "Folate, DFE": {
                    "unit": "µg",
                    "amount": 5.65
                },
                "Vitamin E, added": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Vitamin B-12, added": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "SFA 4:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 6:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 8:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 10:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 12:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 14:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 16:0": {
                    "unit": "g",
                    "amount": 0.155
                },
                "SFA 18:0": {
                    "unit": "g",
                    "amount": 0.063
                },
                "MUFA 18:1": {
                    "unit": "g",
                    "amount": 2.27
                },
                "PUFA 18:2": {
                    "unit": "g",
                    "amount": 0.3915
                },
                "PUFA 18:3": {
                    "unit": "g",
                    "amount": 0.0045
                },
                "PUFA 20:4": {
                    "unit": "g",
                    "amount": 0.0
                },
                "PUFA 22:6 n-3 (DHA)": {
                    "unit": "g",
                    "amount": 0.0
                },
                "MUFA 16:1": {
                    "unit": "g",
                    "amount": 0.006
                },
                "PUFA 18:4": {
                    "unit": "g",
                    "amount": 0.0
                },
                "MUFA 20:1": {
                    "unit": "g",
                    "amount": 0.0065
                },
                "PUFA 20:5 n-3 (EPA)": {
                    "unit": "g",
                    "amount": 0.0
                },
                "MUFA 22:1": {
                    "unit": "g",
                    "amount": 0.0
                },
                "PUFA 22:5 n-3 (DPA)": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Fatty acids, total monounsaturated": {
                    "unit": "g",
                    "amount": 2.285
                },
                "Fatty acids, total polyunsaturated": {
                    "unit": "g",
                    "amount": 0.396
                }
            }
        }
    },
    "image_processing_time": 12.866788547000397,
    "search_time": 6.735765224999341,
    "summary_time": 0.0015074340008141007
},
{
    "summary": {
        "identified_foods": [
            {
                "food_name": "battered fried fish",
                "portion_type": "piece",
                "portion_quantity": 2,
                "gram_weight": 300,
                "usda_food_name": "Fish, fried, battered or breaded",
                "ingredients": [
                    {
                        "ingredient_name": "fish",
                        "portion_type": "piece",
                        "portion_quantity": 1,
                        "gram_weight": 150,
                        "usda_food_name": "Fish, mixed species, fried, battered"
                    },
                    {
                        "ingredient_name": "batter",
                        "portion_type": "gram",
                        "portion_quantity": 50,
                        "gram_weight": 50
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "beer battered fried fish",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 150,
                        "usda_food_name": "Fish, cod, Atlantic, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "cod fish",
                                "portion_type": "gram",
                                "portion_quantity": 120,
                                "gram_weight": 120,
                                "usda_food_name": "Fish, cod, Atlantic, raw"
                            },
                            {
                                "ingredient_name": "beer batter",
                                "portion_type": "gram",
                                "portion_quantity": 30,
                                "gram_weight": 30
                            }
                        ]
                    },
                    {
                        "food_name": "tempura fried fish",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 140,
                        "usda_food_name": "Fish, cod, Atlantic, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "cod fish",
                                "portion_type": "gram",
                                "portion_quantity": 110,
                                "gram_weight": 110,
                                "usda_food_name": "Fish, cod, Atlantic, raw"
                            },
                            {
                                "ingredient_name": "tempura batter",
                                "portion_type": "gram",
                                "portion_quantity": 30,
                                "gram_weight": 30
                            }
                        ]
                    },
                    {
                        "food_name": "panko breaded fried fish",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 160,
                        "usda_food_name": "Fish, cod, Atlantic, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "cod fish",
                                "portion_type": "gram",
                                "portion_quantity": 120,
                                "gram_weight": 120,
                                "usda_food_name": "Fish, cod, Atlantic, raw"
                            },
                            {
                                "ingredient_name": "panko breading",
                                "portion_type": "gram",
                                "portion_quantity": 40,
                                "gram_weight": 40
                            }
                        ]
                    },
                    {
                        "food_name": "southern fried fish",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 155,
                        "usda_food_name": "Fish, catfish, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "catfish",
                                "portion_type": "gram",
                                "portion_quantity": 120,
                                "gram_weight": 120,
                                "usda_food_name": "Fish, catfish, raw"
                            },
                            {
                                "ingredient_name": "southern fried batter",
                                "portion_type": "gram",
                                "portion_quantity": 35,
                                "gram_weight": 35
                            }
                        ]
                    },
                    {
                        "food_name": "crispy fried fish fillet",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 150,
                        "usda_food_name": "Fish, haddock, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "haddock fish",
                                "portion_type": "gram",
                                "portion_quantity": 120,
                                "gram_weight": 120,
                                "usda_food_name": "Fish, haddock, raw"
                            },
                            {
                                "ingredient_name": "crispy batter",
                                "portion_type": "gram",
                                "portion_quantity": 30,
                                "gram_weight": 30
                            }
                        ]
                    }
                ]
            },
            {
                "food_name": "potato wedges",
                "portion_type": "ounce",
                "portion_quantity": 6,
                "gram_weight": 170,
                "usda_food_name": "Potatoes, fried, seasoned, restaurant-prepared",
                "ingredients": [
                    {
                        "ingredient_name": "potato",
                        "portion_type": "gram",
                        "portion_quantity": 150,
                        "gram_weight": 150,
                        "usda_food_name": "Potatoes, roasted"
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "sweet potato wedges",
                        "portion_quantity": 6,
                        "portion_type": "piece",
                        "gram_weight": 150,
                        "usda_food_name": "Sweet potato, cooked, baked in skin, without salt",
                        "ingredients": [
                            {
                                "ingredient_name": "sweet potato",
                                "portion_type": "gram",
                                "portion_quantity": 150,
                                "gram_weight": 150,
                                "usda_food_name": "Sweet potato, cooked, baked in skin, without salt"
                            },
                            {
                                "ingredient_name": "oil",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 14,
                                "usda_food_name": "Oil, vegetable"
                            }
                        ]
                    },
                    {
                        "food_name": "fried yucca wedges",
                        "portion_quantity": 6,
                        "portion_type": "piece",
                        "gram_weight": 160,
                        "usda_food_name": "Cassava, fried",
                        "ingredients": [
                            {
                                "ingredient_name": "yucca (cassava)",
                                "portion_type": "gram",
                                "portion_quantity": 160,
                                "gram_weight": 160,
                                "usda_food_name": "Cassava, fried"
                            },
                            {
                                "ingredient_name": "oil",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 14,
                                "usda_food_name": "Oil, vegetable"
                            }
                        ]
                    },
                    {
                        "food_name": "fried parsnip wedges",
                        "portion_quantity": 6,
                        "portion_type": "piece",
                        "gram_weight": 140,
                        "usda_food_name": "Parsnips, fried",
                        "ingredients": [
                            {
                                "ingredient_name": "parsnip",
                                "portion_type": "gram",
                                "portion_quantity": 140,
                                "gram_weight": 140,
                                "usda_food_name": "Parsnips, fried"
                            },
                            {
                                "ingredient_name": "oil",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 14,
                                "usda_food_name": "Oil, vegetable"
                            }
                        ]
                    },
                    {
                        "food_name": "fried carrot wedges",
                        "portion_quantity": 6,
                        "portion_type": "piece",
                        "gram_weight": 130,
                        "usda_food_name": "Carrots, fried",
                        "ingredients": [
                            {
                                "ingredient_name": "carrot",
                                "portion_type": "gram",
                                "portion_quantity": 130,
                                "gram_weight": 130,
                                "usda_food_name": "Carrots, fried"
                            },
                            {
                                "ingredient_name": "oil",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 14,
                                "usda_food_name": "Oil, vegetable"
                            }
                        ]
                    },
                    {
                        "food_name": "fried zucchini wedges",
                        "portion_quantity": 6,
                        "portion_type": "piece",
                        "gram_weight": 120,
                        "usda_food_name": "Zucchini, fried",
                        "ingredients": [
                            {
                                "ingredient_name": "zucchini",
                                "portion_type": "gram",
                                "portion_quantity": 120,
                                "gram_weight": 120,
                                "usda_food_name": "Zucchini, fried"
                            },
                            {
                                "ingredient_name": "oil",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 14,
                                "usda_food_name": "Oil, vegetable"
                            }
                        ]
                    }
                ]
            },
            {
                "food_name": "lemon wedges",
                "portion_type": "piece",
                "portion_quantity": 2,
                "gram_weight": 40,
                "usda_food_name": "Lemon, raw",
                "ingredients": [
                    {
                        "ingredient_name": "lemon",
                        "portion_type": "piece",
                        "portion_quantity": 2,
                        "gram_weight": 30,
                        "usda_food_name": "Lemons, raw"
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "lime wedges",
                        "portion_quantity": 2,
                        "portion_type": "piece",
                        "gram_weight": 30,
                        "usda_food_name": "Lime, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "Lime",
                                "portion_type": "piece",
                                "portion_quantity": 2,
                                "gram_weight": 30,
                                "usda_food_name": "Lime, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "orange wedges",
                        "portion_quantity": 2,
                        "portion_type": "piece",
                        "gram_weight": 60,
                        "usda_food_name": "Orange, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "Orange",
                                "portion_type": "piece",
                                "portion_quantity": 2,
                                "gram_weight": 60,
                                "usda_food_name": "Orange, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "grapefruit wedges",
                        "portion_quantity": 2,
                        "portion_type": "piece",
                        "gram_weight": 80,
                        "usda_food_name": "Grapefruit, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "Grapefruit",
                                "portion_type": "piece",
                                "portion_quantity": 2,
                                "gram_weight": 80,
                                "usda_food_name": "Grapefruit, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "tangerine wedges",
                        "portion_quantity": 2,
                        "portion_type": "piece",
                        "gram_weight": 50,
                        "usda_food_name": "Tangerine, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "Tangerine",
                                "portion_type": "piece",
                                "portion_quantity": 2,
                                "gram_weight": 50,
                                "usda_food_name": "Tangerine, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "pomelo wedges",
                        "portion_quantity": 2,
                        "portion_type": "piece",
                        "gram_weight": 90,
                        "usda_food_name": "Pomelo, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "Pomelo",
                                "portion_type": "piece",
                                "portion_quantity": 2,
                                "gram_weight": 90,
                                "usda_food_name": "Pomelo, raw"
                            }
                        ]
                    }
                ]
            },
            {
                "food_name": "tartar sauce",
                "portion_type": "tablespoon",
                "portion_quantity": 2,
                "gram_weight": 30,
                "usda_food_name": "Sauce, tartar",
                "ingredients": [
                    {
                        "ingredient_name": "mayonnaise",
                        "portion_type": "tablespoon",
                        "portion_quantity": 2,
                        "gram_weight": 30
                    },
                    {
                        "ingredient_name": "pickle",
                        "portion_type": "teaspoon",
                        "portion_quantity": 1,
                        "gram_weight": 5
                    },
                    {
                        "ingredient_name": "lemon juice",
                        "portion_type": "teaspoon",
                        "portion_quantity": 1,
                        "gram_weight": 5
                    },
                    {
                        "ingredient_name": "chive",
                        "portion_type": "teaspoon",
                        "portion_quantity": 0.5,
                        "gram_weight": 1
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "mayonnaise",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 30,
                        "usda_food_name": "Mayonnaise",
                        "ingredients": [
                            {
                                "ingredient_name": "Egg yolk",
                                "portion_type": "gram",
                                "portion_quantity": 5,
                                "gram_weight": 5
                            },
                            {
                                "ingredient_name": "Oil",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20
                            },
                            {
                                "ingredient_name": "Vinegar",
                                "portion_type": "gram",
                                "portion_quantity": 3,
                                "gram_weight": 3
                            },
                            {
                                "ingredient_name": "Mustard",
                                "portion_type": "gram",
                                "portion_quantity": 2,
                                "gram_weight": 2
                            }
                        ]
                    },
                    {
                        "food_name": "ranch dressing",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 30,
                        "usda_food_name": "Ranch dressing",
                        "ingredients": [
                            {
                                "ingredient_name": "Buttermilk",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            },
                            {
                                "ingredient_name": "Mayonnaise",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15
                            },
                            {
                                "ingredient_name": "Herbs",
                                "portion_type": "gram",
                                "portion_quantity": 3,
                                "gram_weight": 3
                            },
                            {
                                "ingredient_name": "Garlic",
                                "portion_type": "gram",
                                "portion_quantity": 2,
                                "gram_weight": 2
                            }
                        ]
                    },
                    {
                        "food_name": "aioli",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 30,
                        "usda_food_name": "Aioli",
                        "ingredients": [
                            {
                                "ingredient_name": "Garlic",
                                "portion_type": "gram",
                                "portion_quantity": 5,
                                "gram_weight": 5
                            },
                            {
                                "ingredient_name": "Olive oil",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20
                            },
                            {
                                "ingredient_name": "Egg yolk",
                                "portion_type": "gram",
                                "portion_quantity": 5,
                                "gram_weight": 5
                            }
                        ]
                    },
                    {
                        "food_name": "creamy horseradish sauce",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 30,
                        "usda_food_name": "Horseradish sauce",
                        "ingredients": [
                            {
                                "ingredient_name": "Horseradish",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            },
                            {
                                "ingredient_name": "Mayonnaise",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15
                            },
                            {
                                "ingredient_name": "Sour cream",
                                "portion_type": "gram",
                                "portion_quantity": 5,
                                "gram_weight": 5
                            }
                        ]
                    },
                    {
                        "food_name": "blue cheese dressing",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 30,
                        "usda_food_name": "Blue cheese dressing",
                        "ingredients": [
                            {
                                "ingredient_name": "Blue cheese",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            },
                            {
                                "ingredient_name": "Mayonnaise",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15
                            },
                            {
                                "ingredient_name": "Sour cream",
                                "portion_type": "gram",
                                "portion_quantity": 5,
                                "gram_weight": 5
                            }
                        ]
                    }
                ]
            }
        ],
        "matched_entries": {
            "tartar sauce": {
                "db_matched_item": "TARTAR SAUCE, TARTAR",
                "database": "branded",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 6.0,
                        "per_100_gram": 20.0
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 5.01,
                        "per_100_gram": 16.7
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 69.9,
                        "per_100_gram": 233.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    }
                },
                "micro_nutrients": {
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 3.99,
                        "per_100_gram": 13.3
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 300.0,
                        "per_100_gram": 1000.0
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 5.1,
                        "per_100_gram": 17.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 0.999,
                        "per_100_gram": 3.33
                    }
                },
                "ingredients": "WATER, SWEET PICKLE RELISH (CUCUMBERS, DISTILLED VINEGAR, SUGAR, DEXTROSE, SALT, XANTHAN GUM, MUSTARD SEEDS, NATURAL FLAVOR, CURRY POWDER), SOYBEAN OIL, SUGAR, DIJON MUSTARD (WATER, MUSTARD SEEDS, VINEGAR, SALT, WHITE WINE, CITRIC ACID, TARTARIC ACID, SPICES), EGGS, MODIFIED CORN STARCH, DISTILLED VINEGAR, SALT, DEHYDRATED ONION, MODIFIED POTATO STARCH, EGG YOLKS, CANOLA OIL, LEMON JUICE CONCENTRATE, SORBIC ACID AND CALCIUM DISODIUM EDTA (USED TO PROTECT QUALITY), NATURAL FLAVOR, PAPRIKA EXTRACT, BETA-CAROTENE.",
                "nutrition_generation_time": null
            },
            "lemon wedges": {
                "db_matched_item": "Lemon, raw",
                "database": "survey",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 0.12,
                        "per_100_gram": 0.3
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 3.728,
                        "per_100_gram": 9.32
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 11.6,
                        "per_100_gram": 29.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 0.44,
                        "per_100_gram": 1.1
                    }
                },
                "micro_nutrients": {
                    "Alcohol, ethyl": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Water": {
                        "unit": "g",
                        "amount": 35.6,
                        "per_100_gram": 89.0
                    },
                    "Caffeine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Theobromine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 1.0,
                        "per_100_gram": 2.5
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 1.12,
                        "per_100_gram": 2.8
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 10.4,
                        "per_100_gram": 26.0
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 0.24,
                        "per_100_gram": 0.6
                    },
                    "Magnesium, Mg": {
                        "unit": "mg",
                        "amount": 3.2,
                        "per_100_gram": 8.0
                    },
                    "Phosphorus, P": {
                        "unit": "mg",
                        "amount": 6.4,
                        "per_100_gram": 16.0
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 55.2,
                        "per_100_gram": 138.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 0.8,
                        "per_100_gram": 2.0
                    },
                    "Zinc, Zn": {
                        "unit": "mg",
                        "amount": 0.024,
                        "per_100_gram": 0.06
                    },
                    "Copper, Cu": {
                        "unit": "mg",
                        "amount": 0.016,
                        "per_100_gram": 0.04
                    },
                    "Selenium, Se": {
                        "unit": "µg",
                        "amount": 0.16,
                        "per_100_gram": 0.4
                    },
                    "Retinol": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin A, RAE": {
                        "unit": "µg",
                        "amount": 0.4,
                        "per_100_gram": 1.0
                    },
                    "Carotene, beta": {
                        "unit": "µg",
                        "amount": 1.2,
                        "per_100_gram": 3.0
                    },
                    "Carotene, alpha": {
                        "unit": "µg",
                        "amount": 0.4,
                        "per_100_gram": 1.0
                    },
                    "Vitamin E (alpha-tocopherol)": {
                        "unit": "mg",
                        "amount": 0.06,
                        "per_100_gram": 0.15
                    },
                    "Vitamin D (D2 + D3)": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cryptoxanthin, beta": {
                        "unit": "µg",
                        "amount": 8.0,
                        "per_100_gram": 20.0
                    },
                    "Lycopene": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Lutein + zeaxanthin": {
                        "unit": "µg",
                        "amount": 4.4,
                        "per_100_gram": 11.0
                    },
                    "Vitamin C, total ascorbic acid": {
                        "unit": "mg",
                        "amount": 21.2,
                        "per_100_gram": 53.0
                    },
                    "Thiamin": {
                        "unit": "mg",
                        "amount": 0.016,
                        "per_100_gram": 0.04
                    },
                    "Riboflavin": {
                        "unit": "mg",
                        "amount": 0.008,
                        "per_100_gram": 0.02
                    },
                    "Niacin": {
                        "unit": "mg",
                        "amount": 0.04,
                        "per_100_gram": 0.1
                    },
                    "Vitamin B-6": {
                        "unit": "mg",
                        "amount": 0.032,
                        "per_100_gram": 0.08
                    },
                    "Folate, total": {
                        "unit": "µg",
                        "amount": 4.4,
                        "per_100_gram": 11.0
                    },
                    "Vitamin B-12": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Choline, total": {
                        "unit": "mg",
                        "amount": 2.04,
                        "per_100_gram": 5.1
                    },
                    "Vitamin K (phylloquinone)": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Folic acid": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Folate, food": {
                        "unit": "µg",
                        "amount": 4.4,
                        "per_100_gram": 11.0
                    },
                    "Folate, DFE": {
                        "unit": "µg",
                        "amount": 4.4,
                        "per_100_gram": 11.0
                    },
                    "Vitamin E, added": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin B-12, added": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 0.016,
                        "per_100_gram": 0.04
                    },
                    "SFA 4:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 6:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 8:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 10:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 12:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 14:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 16:0": {
                        "unit": "g",
                        "amount": 0.016,
                        "per_100_gram": 0.04
                    },
                    "SFA 18:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 18:1": {
                        "unit": "g",
                        "amount": 0.004,
                        "per_100_gram": 0.01
                    },
                    "PUFA 18:2": {
                        "unit": "g",
                        "amount": 0.024,
                        "per_100_gram": 0.06
                    },
                    "PUFA 18:3": {
                        "unit": "g",
                        "amount": 0.012,
                        "per_100_gram": 0.03
                    },
                    "PUFA 20:4": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 22:6 n-3 (DHA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 16:1": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 18:4": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 20:1": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 20:5 n-3 (EPA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 22:1": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 22:5 n-3 (DPA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total monounsaturated": {
                        "unit": "g",
                        "amount": 0.004,
                        "per_100_gram": 0.01
                    },
                    "Fatty acids, total polyunsaturated": {
                        "unit": "g",
                        "amount": 0.036,
                        "per_100_gram": 0.09
                    }
                },
                "ingredients": "Lemons, raw, without peel",
                "nutrition_generation_time": null
            },
            "battered fried fish": {
                "db_matched_item": "Fish, catfish, fried",
                "database": "survey",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 50.1,
                        "per_100_gram": 16.7
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 35.1,
                        "per_100_gram": 11.7
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 765.0,
                        "per_100_gram": 255.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 40.5,
                        "per_100_gram": 13.5
                    }
                },
                "micro_nutrients": {
                    "Alcohol, ethyl": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Water": {
                        "unit": "g",
                        "amount": 171.6,
                        "per_100_gram": 57.2
                    },
                    "Caffeine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Theobromine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 0.6,
                        "per_100_gram": 0.2
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 1.5,
                        "per_100_gram": 0.5
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 63.0,
                        "per_100_gram": 21.0
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 3.21,
                        "per_100_gram": 1.07
                    },
                    "Magnesium, Mg": {
                        "unit": "mg",
                        "amount": 57.0,
                        "per_100_gram": 19.0
                    },
                    "Phosphorus, P": {
                        "unit": "mg",
                        "amount": 534.0,
                        "per_100_gram": 178.0
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 762.0,
                        "per_100_gram": 254.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 1254.0,
                        "per_100_gram": 418.0
                    },
                    "Zinc, Zn": {
                        "unit": "mg",
                        "amount": 1.53,
                        "per_100_gram": 0.51
                    },
                    "Copper, Cu": {
                        "unit": "mg",
                        "amount": 0.15,
                        "per_100_gram": 0.05
                    },
                    "Selenium, Se": {
                        "unit": "µg",
                        "amount": 28.2,
                        "per_100_gram": 9.4
                    },
                    "Retinol": {
                        "unit": "µg",
                        "amount": 9.0,
                        "per_100_gram": 3.0
                    },
                    "Vitamin A, RAE": {
                        "unit": "µg",
                        "amount": 9.0,
                        "per_100_gram": 3.0
                    },
                    "Carotene, beta": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Carotene, alpha": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin E (alpha-tocopherol)": {
                        "unit": "mg",
                        "amount": 8.58,
                        "per_100_gram": 2.86
                    },
                    "Vitamin D (D2 + D3)": {
                        "unit": "µg",
                        "amount": 0.6,
                        "per_100_gram": 0.2
                    },
                    "Cryptoxanthin, beta": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Lycopene": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Lutein + zeaxanthin": {
                        "unit": "µg",
                        "amount": 30.0,
                        "per_100_gram": 10.0
                    },
                    "Vitamin C, total ascorbic acid": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Thiamin": {
                        "unit": "mg",
                        "amount": 0.48,
                        "per_100_gram": 0.16
                    },
                    "Riboflavin": {
                        "unit": "mg",
                        "amount": 0.39,
                        "per_100_gram": 0.13
                    },
                    "Niacin": {
                        "unit": "mg",
                        "amount": 7.89,
                        "per_100_gram": 2.63
                    },
                    "Vitamin B-6": {
                        "unit": "mg",
                        "amount": 0.36,
                        "per_100_gram": 0.12
                    },
                    "Folate, total": {
                        "unit": "µg",
                        "amount": 93.0,
                        "per_100_gram": 31.0
                    },
                    "Vitamin B-12": {
                        "unit": "µg",
                        "amount": 6.0,
                        "per_100_gram": 2.0
                    },
                    "Choline, total": {
                        "unit": "mg",
                        "amount": 168.9,
                        "per_100_gram": 56.3
                    },
                    "Vitamin K (phylloquinone)": {
                        "unit": "µg",
                        "amount": 40.8,
                        "per_100_gram": 13.6
                    },
                    "Folic acid": {
                        "unit": "µg",
                        "amount": 60.0,
                        "per_100_gram": 20.0
                    },
                    "Folate, food": {
                        "unit": "µg",
                        "amount": 33.0,
                        "per_100_gram": 11.0
                    },
                    "Folate, DFE": {
                        "unit": "µg",
                        "amount": 135.0,
                        "per_100_gram": 45.0
                    },
                    "Vitamin E, added": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin B-12, added": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 144.0,
                        "per_100_gram": 48.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 7.98,
                        "per_100_gram": 2.66
                    },
                    "SFA 4:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 6:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 8:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 10:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 12:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 14:0": {
                        "unit": "g",
                        "amount": 0.15,
                        "per_100_gram": 0.05
                    },
                    "SFA 16:0": {
                        "unit": "g",
                        "amount": 5.73,
                        "per_100_gram": 1.91
                    },
                    "SFA 18:0": {
                        "unit": "g",
                        "amount": 1.74,
                        "per_100_gram": 0.58
                    },
                    "MUFA 18:1": {
                        "unit": "g",
                        "amount": 20.07,
                        "per_100_gram": 6.69
                    },
                    "PUFA 18:2": {
                        "unit": "g",
                        "amount": 14.1,
                        "per_100_gram": 4.7
                    },
                    "PUFA 18:3": {
                        "unit": "g",
                        "amount": 1.71,
                        "per_100_gram": 0.57
                    },
                    "PUFA 20:4": {
                        "unit": "g",
                        "amount": 0.09,
                        "per_100_gram": 0.03
                    },
                    "PUFA 22:6 n-3 (DHA)": {
                        "unit": "g",
                        "amount": 0.12,
                        "per_100_gram": 0.04
                    },
                    "MUFA 16:1": {
                        "unit": "g",
                        "amount": 0.45,
                        "per_100_gram": 0.15
                    },
                    "PUFA 18:4": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 20:1": {
                        "unit": "g",
                        "amount": 0.39,
                        "per_100_gram": 0.13
                    },
                    "PUFA 20:5 n-3 (EPA)": {
                        "unit": "g",
                        "amount": 0.03,
                        "per_100_gram": 0.01
                    },
                    "MUFA 22:1": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 22:5 n-3 (DPA)": {
                        "unit": "g",
                        "amount": 0.03,
                        "per_100_gram": 0.01
                    },
                    "Fatty acids, total monounsaturated": {
                        "unit": "g",
                        "amount": 21.0,
                        "per_100_gram": 7.0
                    },
                    "Fatty acids, total polyunsaturated": {
                        "unit": "g",
                        "amount": 16.44,
                        "per_100_gram": 5.48
                    }
                },
                "ingredients": "Breading or batter as ingredient in food, Fish, catfish, channel, farmed, raw, Salt, table, Vegetable oil, NFS",
                "nutrition_generation_time": null
            },
            "potato wedges": {
                "db_matched_item": "potato wedges",
                "database": "openai",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 0,
                        "per_100_gram": 0
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 27.06,
                        "per_100_gram": 15.92
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 3.57,
                        "per_100_gram": 2.1
                    },
                    "Calories": {
                        "unit": "kcal",
                        "amount": 130,
                        "per_100_gram": 76.47
                    }
                },
                "micro_nutrients": [
                    {
                        "Water": {
                            "unit": "g",
                            "amount": 116.57,
                            "per_100_gram": 68.57
                        }
                    }
                ],
                "ingredients": "potato",
                "nutrition_generation_time": 2.400294687000496
            }
        },
        "nutrition_summary": {
            "macro_nutrients": {
                "Fat": {
                    "unit": "g",
                    "amount": 56.22
                },
                "Carbohydrate": {
                    "unit": "g",
                    "amount": 43.838
                },
                "calories": {
                    "unit": "kcal",
                    "amount": 846.5
                },
                "Protein": {
                    "unit": "g",
                    "amount": 40.94
                }
            },
            "micro_nutrients": {
                "Total Sugars": {
                    "unit": "g",
                    "amount": 5.59
                },
                "Sodium, Na": {
                    "unit": "mg",
                    "amount": 1554.8
                },
                "Cholesterol": {
                    "unit": "mg",
                    "amount": 149.1
                },
                "Fatty acids, total saturated": {
                    "unit": "g",
                    "amount": 8.995
                },
                "Alcohol, ethyl": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Water": {
                    "unit": "g",
                    "amount": 207.2
                },
                "Caffeine": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Theobromine": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Fiber, total dietary": {
                    "unit": "g",
                    "amount": 2.62
                },
                "Calcium, Ca": {
                    "unit": "mg",
                    "amount": 73.4
                },
                "Iron, Fe": {
                    "unit": "mg",
                    "amount": 3.45
                },
                "Magnesium, Mg": {
                    "unit": "mg",
                    "amount": 60.2
                },
                "Phosphorus, P": {
                    "unit": "mg",
                    "amount": 540.4
                },
                "Potassium, K": {
                    "unit": "mg",
                    "amount": 817.2
                },
                "Zinc, Zn": {
                    "unit": "mg",
                    "amount": 1.554
                },
                "Copper, Cu": {
                    "unit": "mg",
                    "amount": 0.166
                },
                "Selenium, Se": {
                    "unit": "µg",
                    "amount": 28.36
                },
                "Retinol": {
                    "unit": "µg",
                    "amount": 9.0
                },
                "Vitamin A, RAE": {
                    "unit": "µg",
                    "amount": 9.4
                },
                "Carotene, beta": {
                    "unit": "µg",
                    "amount": 1.2
                },
                "Carotene, alpha": {
                    "unit": "µg",
                    "amount": 0.4
                },
                "Vitamin E (alpha-tocopherol)": {
                    "unit": "mg",
                    "amount": 8.64
                },
                "Vitamin D (D2 + D3)": {
                    "unit": "µg",
                    "amount": 0.6
                },
                "Cryptoxanthin, beta": {
                    "unit": "µg",
                    "amount": 8.0
                },
                "Lycopene": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Lutein + zeaxanthin": {
                    "unit": "µg",
                    "amount": 34.4
                },
                "Vitamin C, total ascorbic acid": {
                    "unit": "mg",
                    "amount": 21.2
                },
                "Thiamin": {
                    "unit": "mg",
                    "amount": 0.496
                },
                "Riboflavin": {
                    "unit": "mg",
                    "amount": 0.398
                },
                "Niacin": {
                    "unit": "mg",
                    "amount": 7.93
                },
                "Vitamin B-6": {
                    "unit": "mg",
                    "amount": 0.392
                },
                "Folate, total": {
                    "unit": "µg",
                    "amount": 97.4
                },
                "Vitamin B-12": {
                    "unit": "µg",
                    "amount": 6.0
                },
                "Choline, total": {
                    "unit": "mg",
                    "amount": 170.94
                },
                "Vitamin K (phylloquinone)": {
                    "unit": "µg",
                    "amount": 40.8
                },
                "Folic acid": {
                    "unit": "µg",
                    "amount": 60.0
                },
                "Folate, food": {
                    "unit": "µg",
                    "amount": 37.4
                },
                "Folate, DFE": {
                    "unit": "µg",
                    "amount": 139.4
                },
                "Vitamin E, added": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Vitamin B-12, added": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "SFA 4:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 6:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 8:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 10:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 12:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 14:0": {
                    "unit": "g",
                    "amount": 0.15
                },
                "SFA 16:0": {
                    "unit": "g",
                    "amount": 5.746
                },
                "SFA 18:0": {
                    "unit": "g",
                    "amount": 1.74
                },
                "MUFA 18:1": {
                    "unit": "g",
                    "amount": 20.074
                },
                "PUFA 18:2": {
                    "unit": "g",
                    "amount": 14.124
                },
                "PUFA 18:3": {
                    "unit": "g",
                    "amount": 1.722
                },
                "PUFA 20:4": {
                    "unit": "g",
                    "amount": 0.09
                },
                "PUFA 22:6 n-3 (DHA)": {
                    "unit": "g",
                    "amount": 0.12
                },
                "MUFA 16:1": {
                    "unit": "g",
                    "amount": 0.45
                },
                "PUFA 18:4": {
                    "unit": "g",
                    "amount": 0.0
                },
                "MUFA 20:1": {
                    "unit": "g",
                    "amount": 0.39
                },
                "PUFA 20:5 n-3 (EPA)": {
                    "unit": "g",
                    "amount": 0.03
                },
                "MUFA 22:1": {
                    "unit": "g",
                    "amount": 0.0
                },
                "PUFA 22:5 n-3 (DPA)": {
                    "unit": "g",
                    "amount": 0.03
                },
                "Fatty acids, total monounsaturated": {
                    "unit": "g",
                    "amount": 21.004
                },
                "Fatty acids, total polyunsaturated": {
                    "unit": "g",
                    "amount": 16.476
                }
            }
        }
    },
    "image_processing_time": 12.555305547000899,
    "search_time": 4.034804304999852,
    "summary_time": 0.001503518999015796
},
{
    "summary": {
        "identified_foods": [
            {
                "food_name": "fried rice with egg crepe",
                "portion_type": "plate",
                "portion_quantity": 1,
                "gram_weight": 350,
                "ingredients": [
                    {
                        "ingredient_name": "rice",
                        "portion_type": "gram",
                        "portion_quantity": 150,
                        "gram_weight": 150,
                        "usda_food_name": "Rice, white, long-grain, cooked"
                    },
                    {
                        "ingredient_name": "egg",
                        "portion_type": "piece",
                        "portion_quantity": 2,
                        "gram_weight": 100,
                        "usda_food_name": "Egg, whole, fried"
                    },
                    {
                        "ingredient_name": "chicken",
                        "portion_type": "gram",
                        "portion_quantity": 50,
                        "gram_weight": 50
                    },
                    {
                        "ingredient_name": "green onion",
                        "portion_type": "gram",
                        "portion_quantity": 10,
                        "gram_weight": 10
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "omurice",
                        "portion_quantity": 1,
                        "portion_type": "plate",
                        "gram_weight": 350,
                        "usda_food_name": "Omurice",
                        "ingredients": [
                            {
                                "ingredient_name": "rice",
                                "portion_type": "cup",
                                "portion_quantity": 1,
                                "gram_weight": 158,
                                "usda_food_name": "Rice, white, long-grain, cooked"
                            },
                            {
                                "ingredient_name": "egg crepe",
                                "portion_type": "piece",
                                "portion_quantity": 1,
                                "gram_weight": 100
                            },
                            {
                                "ingredient_name": "chicken",
                                "portion_type": "ounce",
                                "portion_quantity": 3,
                                "gram_weight": 85,
                                "usda_food_name": "Chicken, broilers or fryers, meat only, cooked, roasted"
                            },
                            {
                                "ingredient_name": "ketchup",
                                "portion_type": "tablespoon",
                                "portion_quantity": 2,
                                "gram_weight": 30
                            }
                        ]
                    },
                    {
                        "food_name": "fried rice with scrambled eggs",
                        "portion_quantity": 1,
                        "portion_type": "plate",
                        "gram_weight": 300,
                        "usda_food_name": "Fried rice with egg",
                        "ingredients": [
                            {
                                "ingredient_name": "rice",
                                "portion_type": "cup",
                                "portion_quantity": 1,
                                "gram_weight": 158,
                                "usda_food_name": "Rice, white, long-grain, cooked"
                            },
                            {
                                "ingredient_name": "scrambled eggs",
                                "portion_type": "piece",
                                "portion_quantity": 2,
                                "gram_weight": 100,
                                "usda_food_name": "Egg, whole, cooked, scrambled"
                            },
                            {
                                "ingredient_name": "vegetables",
                                "portion_type": "cup",
                                "portion_quantity": 0.25,
                                "gram_weight": 40
                            },
                            {
                                "ingredient_name": "oil",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 14
                            }
                        ]
                    },
                    {
                        "food_name": "egg fried rice wrapped in thin omelet",
                        "portion_quantity": 1,
                        "portion_type": "plate",
                        "gram_weight": 320,
                        "ingredients": [
                            {
                                "ingredient_name": "fried rice",
                                "portion_type": "cup",
                                "portion_quantity": 1,
                                "gram_weight": 158
                            },
                            {
                                "ingredient_name": "thin omelet",
                                "portion_type": "piece",
                                "portion_quantity": 1,
                                "gram_weight": 100
                            }
                        ]
                    },
                    {
                        "food_name": "chicken fried rice with egg wrap",
                        "portion_quantity": 1,
                        "portion_type": "plate",
                        "gram_weight": 350,
                        "ingredients": [
                            {
                                "ingredient_name": "fried rice",
                                "portion_type": "cup",
                                "portion_quantity": 1,
                                "gram_weight": 158
                            },
                            {
                                "ingredient_name": "chicken",
                                "portion_type": "ounce",
                                "portion_quantity": 3,
                                "gram_weight": 85
                            },
                            {
                                "ingredient_name": "egg wrap",
                                "portion_type": "piece",
                                "portion_quantity": 1,
                                "gram_weight": 100
                            }
                        ]
                    },
                    {
                        "food_name": "fried rice with egg sheet",
                        "portion_quantity": 1,
                        "portion_type": "plate",
                        "gram_weight": 300,
                        "ingredients": [
                            {
                                "ingredient_name": "fried rice",
                                "portion_type": "cup",
                                "portion_quantity": 1,
                                "gram_weight": 158
                            },
                            {
                                "ingredient_name": "egg sheet",
                                "portion_type": "piece",
                                "portion_quantity": 1,
                                "gram_weight": 100
                            }
                        ]
                    }
                ]
            },
            {
                "food_name": "bean sprouts",
                "portion_type": "cup",
                "portion_quantity": 0.5,
                "gram_weight": 45,
                "usda_food_name": "Bean sprouts, raw",
                "ingredients": [
                    {
                        "ingredient_name": "bean sprouts",
                        "portion_type": "gram",
                        "portion_quantity": 100,
                        "gram_weight": 100,
                        "usda_food_name": "Bean sprouts, raw"
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "alfalfa sprouts",
                        "portion_quantity": 50,
                        "portion_type": "gram",
                        "gram_weight": 50,
                        "usda_food_name": "Sprouts, alfalfa",
                        "ingredients": [
                            {
                                "ingredient_name": "alfalfa sprouts",
                                "portion_type": "gram",
                                "portion_quantity": 50,
                                "gram_weight": 50,
                                "usda_food_name": "Sprouts, alfalfa"
                            }
                        ]
                    },
                    {
                        "food_name": "mung bean sprouts",
                        "portion_quantity": 50,
                        "portion_type": "gram",
                        "gram_weight": 50,
                        "usda_food_name": "Sprouts, mung bean",
                        "ingredients": [
                            {
                                "ingredient_name": "mung bean sprouts",
                                "portion_type": "gram",
                                "portion_quantity": 50,
                                "gram_weight": 50,
                                "usda_food_name": "Sprouts, mung bean"
                            }
                        ]
                    },
                    {
                        "food_name": "soybean sprouts",
                        "portion_quantity": 50,
                        "portion_type": "gram",
                        "gram_weight": 50,
                        "usda_food_name": "Sprouts, soybean",
                        "ingredients": [
                            {
                                "ingredient_name": "soybean sprouts",
                                "portion_type": "gram",
                                "portion_quantity": 50,
                                "gram_weight": 50,
                                "usda_food_name": "Sprouts, soybean"
                            }
                        ]
                    },
                    {
                        "food_name": "pea shoots",
                        "portion_quantity": 50,
                        "portion_type": "gram",
                        "gram_weight": 50,
                        "usda_food_name": "Pea shoots",
                        "ingredients": [
                            {
                                "ingredient_name": "pea shoots",
                                "portion_type": "gram",
                                "portion_quantity": 50,
                                "gram_weight": 50,
                                "usda_food_name": "Pea shoots"
                            }
                        ]
                    },
                    {
                        "food_name": "radish sprouts",
                        "portion_quantity": 50,
                        "portion_type": "gram",
                        "gram_weight": 50,
                        "usda_food_name": "Sprouts, radish",
                        "ingredients": [
                            {
                                "ingredient_name": "radish sprouts",
                                "portion_type": "gram",
                                "portion_quantity": 50,
                                "gram_weight": 50,
                                "usda_food_name": "Sprouts, radish"
                            }
                        ]
                    }
                ]
            }
        ],
        "matched_entries": {
            "bean sprouts": {
                "db_matched_item": "Bean sprouts, raw",
                "database": "survey",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 0.081,
                        "per_100_gram": 0.18
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 2.673,
                        "per_100_gram": 5.94
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 13.5,
                        "per_100_gram": 30.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 1.368,
                        "per_100_gram": 3.04
                    }
                },
                "micro_nutrients": {
                    "Alcohol, ethyl": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Water": {
                        "unit": "g",
                        "amount": 40.68,
                        "per_100_gram": 90.4
                    },
                    "Caffeine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Theobromine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 1.8585,
                        "per_100_gram": 4.13
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 0.81,
                        "per_100_gram": 1.8
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 5.85,
                        "per_100_gram": 13.0
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 0.4095,
                        "per_100_gram": 0.91
                    },
                    "Magnesium, Mg": {
                        "unit": "mg",
                        "amount": 9.45,
                        "per_100_gram": 21.0
                    },
                    "Phosphorus, P": {
                        "unit": "mg",
                        "amount": 24.3,
                        "per_100_gram": 54.0
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 67.05,
                        "per_100_gram": 149.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 2.7,
                        "per_100_gram": 6.0
                    },
                    "Zinc, Zn": {
                        "unit": "mg",
                        "amount": 0.1845,
                        "per_100_gram": 0.41
                    },
                    "Copper, Cu": {
                        "unit": "mg",
                        "amount": 0.072,
                        "per_100_gram": 0.16
                    },
                    "Selenium, Se": {
                        "unit": "µg",
                        "amount": 0.27,
                        "per_100_gram": 0.6
                    },
                    "Retinol": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin A, RAE": {
                        "unit": "µg",
                        "amount": 0.45,
                        "per_100_gram": 1.0
                    },
                    "Carotene, beta": {
                        "unit": "µg",
                        "amount": 2.7,
                        "per_100_gram": 6.0
                    },
                    "Carotene, alpha": {
                        "unit": "µg",
                        "amount": 2.7,
                        "per_100_gram": 6.0
                    },
                    "Vitamin E (alpha-tocopherol)": {
                        "unit": "mg",
                        "amount": 0.045,
                        "per_100_gram": 0.1
                    },
                    "Vitamin D (D2 + D3)": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cryptoxanthin, beta": {
                        "unit": "µg",
                        "amount": 2.7,
                        "per_100_gram": 6.0
                    },
                    "Lycopene": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Lutein + zeaxanthin": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin C, total ascorbic acid": {
                        "unit": "mg",
                        "amount": 5.94,
                        "per_100_gram": 13.2
                    },
                    "Thiamin": {
                        "unit": "mg",
                        "amount": 0.036,
                        "per_100_gram": 0.08
                    },
                    "Riboflavin": {
                        "unit": "mg",
                        "amount": 0.054,
                        "per_100_gram": 0.12
                    },
                    "Niacin": {
                        "unit": "mg",
                        "amount": 0.3375,
                        "per_100_gram": 0.75
                    },
                    "Vitamin B-6": {
                        "unit": "mg",
                        "amount": 0.0405,
                        "per_100_gram": 0.09
                    },
                    "Folate, total": {
                        "unit": "µg",
                        "amount": 27.45,
                        "per_100_gram": 61.0
                    },
                    "Vitamin B-12": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Choline, total": {
                        "unit": "mg",
                        "amount": 6.48,
                        "per_100_gram": 14.4
                    },
                    "Vitamin K (phylloquinone)": {
                        "unit": "µg",
                        "amount": 14.85,
                        "per_100_gram": 33.0
                    },
                    "Folic acid": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Folate, food": {
                        "unit": "µg",
                        "amount": 27.45,
                        "per_100_gram": 61.0
                    },
                    "Folate, DFE": {
                        "unit": "µg",
                        "amount": 27.45,
                        "per_100_gram": 61.0
                    },
                    "Vitamin E, added": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin B-12, added": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 0.0225,
                        "per_100_gram": 0.05
                    },
                    "SFA 4:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 6:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 8:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 10:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 12:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 14:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 16:0": {
                        "unit": "g",
                        "amount": 0.0135,
                        "per_100_gram": 0.03
                    },
                    "SFA 18:0": {
                        "unit": "g",
                        "amount": 0.0045,
                        "per_100_gram": 0.01
                    },
                    "MUFA 18:1": {
                        "unit": "g",
                        "amount": 0.009,
                        "per_100_gram": 0.02
                    },
                    "PUFA 18:2": {
                        "unit": "g",
                        "amount": 0.018,
                        "per_100_gram": 0.04
                    },
                    "PUFA 18:3": {
                        "unit": "g",
                        "amount": 0.009,
                        "per_100_gram": 0.02
                    },
                    "PUFA 20:4": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 22:6 n-3 (DHA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 16:1": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 18:4": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 20:1": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 20:5 n-3 (EPA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 22:1": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 22:5 n-3 (DPA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total monounsaturated": {
                        "unit": "g",
                        "amount": 0.009,
                        "per_100_gram": 0.02
                    },
                    "Fatty acids, total polyunsaturated": {
                        "unit": "g",
                        "amount": 0.027,
                        "per_100_gram": 0.06
                    }
                },
                "ingredients": "Mung beans, mature seeds, sprouted, raw",
                "nutrition_generation_time": null
            },
            "fried rice with egg crepe": {
                "db_matched_item": "fried rice with egg crepe",
                "database": "openai",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 18.5,
                        "per_100_gram": 5.29
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 110.5,
                        "per_100_gram": 31.57
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 28.5,
                        "per_100_gram": 8.14
                    },
                    "Calories": {
                        "unit": "kcal",
                        "amount": 755,
                        "per_100_gram": 215.71
                    }
                },
                "micro_nutrients": [
                    {
                        "Water": {
                            "unit": "g",
                            "amount": 180,
                            "per_100_gram": 51.43
                        }
                    },
                    {
                        "Cholesterol": {
                            "unit": "mg",
                            "amount": 425,
                            "per_100_gram": 121.43
                        }
                    },
                    {
                        "Sodium": {
                            "unit": "mg",
                            "amount": 780,
                            "per_100_gram": 222.86
                        }
                    },
                    {
                        "Potassium": {
                            "unit": "mg",
                            "amount": 500,
                            "per_100_gram": 142.86
                        }
                    },
                    {
                        "Calcium": {
                            "unit": "mg",
                            "amount": 80,
                            "per_100_gram": 22.86
                        }
                    },
                    {
                        "Iron": {
                            "unit": "mg",
                            "amount": 4.5,
                            "per_100_gram": 1.29
                        }
                    },
                    {
                        "Vitamin A": {
                            "unit": "µg",
                            "amount": 350,
                            "per_100_gram": 100
                        }
                    },
                    {
                        "Vitamin C": {
                            "unit": "mg",
                            "amount": 6,
                            "per_100_gram": 1.71
                        }
                    }
                ],
                "ingredients": "rice, egg, chicken, green onion",
                "nutrition_generation_time": 3.4554148410006746
            }
        },
        "nutrition_summary": {
            "macro_nutrients": {
                "Fat": {
                    "unit": "g",
                    "amount": 0.081
                },
                "Carbohydrate": {
                    "unit": "g",
                    "amount": 2.673
                },
                "calories": {
                    "unit": "kcal",
                    "amount": 13.5
                },
                "Protein": {
                    "unit": "g",
                    "amount": 1.368
                }
            },
            "micro_nutrients": {
                "Alcohol, ethyl": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Water": {
                    "unit": "g",
                    "amount": 40.68
                },
                "Caffeine": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Theobromine": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Total Sugars": {
                    "unit": "g",
                    "amount": 1.8585
                },
                "Fiber, total dietary": {
                    "unit": "g",
                    "amount": 0.81
                },
                "Calcium, Ca": {
                    "unit": "mg",
                    "amount": 5.85
                },
                "Iron, Fe": {
                    "unit": "mg",
                    "amount": 0.4095
                },
                "Magnesium, Mg": {
                    "unit": "mg",
                    "amount": 9.45
                },
                "Phosphorus, P": {
                    "unit": "mg",
                    "amount": 24.3
                },
                "Potassium, K": {
                    "unit": "mg",
                    "amount": 67.05
                },
                "Sodium, Na": {
                    "unit": "mg",
                    "amount": 2.7
                },
                "Zinc, Zn": {
                    "unit": "mg",
                    "amount": 0.1845
                },
                "Copper, Cu": {
                    "unit": "mg",
                    "amount": 0.072
                },
                "Selenium, Se": {
                    "unit": "µg",
                    "amount": 0.27
                },
                "Retinol": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Vitamin A, RAE": {
                    "unit": "µg",
                    "amount": 0.45
                },
                "Carotene, beta": {
                    "unit": "µg",
                    "amount": 2.7
                },
                "Carotene, alpha": {
                    "unit": "µg",
                    "amount": 2.7
                },
                "Vitamin E (alpha-tocopherol)": {
                    "unit": "mg",
                    "amount": 0.045
                },
                "Vitamin D (D2 + D3)": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Cryptoxanthin, beta": {
                    "unit": "µg",
                    "amount": 2.7
                },
                "Lycopene": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Lutein + zeaxanthin": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Vitamin C, total ascorbic acid": {
                    "unit": "mg",
                    "amount": 5.94
                },
                "Thiamin": {
                    "unit": "mg",
                    "amount": 0.036
                },
                "Riboflavin": {
                    "unit": "mg",
                    "amount": 0.054
                },
                "Niacin": {
                    "unit": "mg",
                    "amount": 0.3375
                },
                "Vitamin B-6": {
                    "unit": "mg",
                    "amount": 0.0405
                },
                "Folate, total": {
                    "unit": "µg",
                    "amount": 27.45
                },
                "Vitamin B-12": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Choline, total": {
                    "unit": "mg",
                    "amount": 6.48
                },
                "Vitamin K (phylloquinone)": {
                    "unit": "µg",
                    "amount": 14.85
                },
                "Folic acid": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Folate, food": {
                    "unit": "µg",
                    "amount": 27.45
                },
                "Folate, DFE": {
                    "unit": "µg",
                    "amount": 27.45
                },
                "Vitamin E, added": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Vitamin B-12, added": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Cholesterol": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Fatty acids, total saturated": {
                    "unit": "g",
                    "amount": 0.0225
                },
                "SFA 4:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 6:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 8:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 10:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 12:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 14:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 16:0": {
                    "unit": "g",
                    "amount": 0.0135
                },
                "SFA 18:0": {
                    "unit": "g",
                    "amount": 0.0045
                },
                "MUFA 18:1": {
                    "unit": "g",
                    "amount": 0.009
                },
                "PUFA 18:2": {
                    "unit": "g",
                    "amount": 0.018
                },
                "PUFA 18:3": {
                    "unit": "g",
                    "amount": 0.009
                },
                "PUFA 20:4": {
                    "unit": "g",
                    "amount": 0.0
                },
                "PUFA 22:6 n-3 (DHA)": {
                    "unit": "g",
                    "amount": 0.0
                },
                "MUFA 16:1": {
                    "unit": "g",
                    "amount": 0.0
                },
                "PUFA 18:4": {
                    "unit": "g",
                    "amount": 0.0
                },
                "MUFA 20:1": {
                    "unit": "g",
                    "amount": 0.0
                },
                "PUFA 20:5 n-3 (EPA)": {
                    "unit": "g",
                    "amount": 0.0
                },
                "MUFA 22:1": {
                    "unit": "g",
                    "amount": 0.0
                },
                "PUFA 22:5 n-3 (DPA)": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Fatty acids, total monounsaturated": {
                    "unit": "g",
                    "amount": 0.009
                },
                "Fatty acids, total polyunsaturated": {
                    "unit": "g",
                    "amount": 0.027
                }
            }
        }
    },
    "image_processing_time": 11.568874598000548,
    "search_time": 4.513526280001315,
    "summary_time": 0.0007712520000495715
},
{
    "summary": {
        "identified_foods": [
            {
                "food_name": "lobster bisque with cream and chives",
                "portion_type": "cup",
                "portion_quantity": 1,
                "gram_weight": 245,
                "usda_food_name": "Soup, lobster bisque",
                "ingredients": [
                    {
                        "ingredient_name": "lobster bisque",
                        "portion_type": "cup",
                        "portion_quantity": 1,
                        "gram_weight": 240
                    },
                    {
                        "ingredient_name": "cream",
                        "portion_type": "tablespoon",
                        "portion_quantity": 1,
                        "gram_weight": 15,
                        "usda_food_name": "Cream, heavy whipping"
                    },
                    {
                        "ingredient_name": "chives",
                        "portion_type": "teaspoon",
                        "portion_quantity": 1,
                        "gram_weight": 1,
                        "usda_food_name": "Chives, raw"
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "crab bisque with cream and chives",
                        "portion_quantity": 1,
                        "portion_type": "plate",
                        "gram_weight": 300,
                        "usda_food_name": "Crab bisque",
                        "ingredients": [
                            {
                                "ingredient_name": "crab meat",
                                "portion_type": "gram",
                                "portion_quantity": 100,
                                "gram_weight": 100,
                                "usda_food_name": "Crab, mixed species"
                            },
                            {
                                "ingredient_name": "cream",
                                "portion_type": "tablespoon",
                                "portion_quantity": 2,
                                "gram_weight": 30,
                                "usda_food_name": "Cream, heavy whipping"
                            },
                            {
                                "ingredient_name": "chives",
                                "portion_type": "teaspoon",
                                "portion_quantity": 1,
                                "gram_weight": 1,
                                "usda_food_name": "Chives"
                            }
                        ]
                    },
                    {
                        "food_name": "shrimp bisque with cream and chives",
                        "portion_quantity": 1,
                        "portion_type": "plate",
                        "gram_weight": 300,
                        "usda_food_name": "Shrimp bisque",
                        "ingredients": [
                            {
                                "ingredient_name": "shrimp",
                                "portion_type": "gram",
                                "portion_quantity": 100,
                                "gram_weight": 100,
                                "usda_food_name": "Shrimp, cooked, moist heat"
                            },
                            {
                                "ingredient_name": "cream",
                                "portion_type": "tablespoon",
                                "portion_quantity": 2,
                                "gram_weight": 30,
                                "usda_food_name": "Cream, heavy whipping"
                            },
                            {
                                "ingredient_name": "chives",
                                "portion_type": "teaspoon",
                                "portion_quantity": 1,
                                "gram_weight": 1,
                                "usda_food_name": "Chives"
                            }
                        ]
                    },
                    {
                        "food_name": "tomato bisque with cream and chives",
                        "portion_quantity": 1,
                        "portion_type": "plate",
                        "gram_weight": 300,
                        "usda_food_name": "Tomato bisque",
                        "ingredients": [
                            {
                                "ingredient_name": "tomato",
                                "portion_type": "gram",
                                "portion_quantity": 150,
                                "gram_weight": 150,
                                "usda_food_name": "Tomatoes, red, ripe, raw"
                            },
                            {
                                "ingredient_name": "cream",
                                "portion_type": "tablespoon",
                                "portion_quantity": 2,
                                "gram_weight": 30,
                                "usda_food_name": "Cream, heavy whipping"
                            },
                            {
                                "ingredient_name": "chives",
                                "portion_type": "teaspoon",
                                "portion_quantity": 1,
                                "gram_weight": 1,
                                "usda_food_name": "Chives"
                            }
                        ]
                    },
                    {
                        "food_name": "seafood chowder with cream and chives",
                        "portion_quantity": 1,
                        "portion_type": "plate",
                        "gram_weight": 320,
                        "usda_food_name": "Seafood chowder",
                        "ingredients": [
                            {
                                "ingredient_name": "mixed seafood",
                                "portion_type": "gram",
                                "portion_quantity": 120,
                                "gram_weight": 120,
                                "usda_food_name": "Seafood mix"
                            },
                            {
                                "ingredient_name": "cream",
                                "portion_type": "tablespoon",
                                "portion_quantity": 2,
                                "gram_weight": 30,
                                "usda_food_name": "Cream, heavy whipping"
                            },
                            {
                                "ingredient_name": "chives",
                                "portion_type": "teaspoon",
                                "portion_quantity": 1,
                                "gram_weight": 1,
                                "usda_food_name": "Chives"
                            }
                        ]
                    },
                    {
                        "food_name": "pumpkin bisque with cream and chives",
                        "portion_quantity": 1,
                        "portion_type": "plate",
                        "gram_weight": 300,
                        "usda_food_name": "Pumpkin bisque",
                        "ingredients": [
                            {
                                "ingredient_name": "pumpkin",
                                "portion_type": "gram",
                                "portion_quantity": 150,
                                "gram_weight": 150,
                                "usda_food_name": "Pumpkin, raw"
                            },
                            {
                                "ingredient_name": "cream",
                                "portion_type": "tablespoon",
                                "portion_quantity": 2,
                                "gram_weight": 30,
                                "usda_food_name": "Cream, heavy whipping"
                            },
                            {
                                "ingredient_name": "chives",
                                "portion_type": "teaspoon",
                                "portion_quantity": 1,
                                "gram_weight": 1,
                                "usda_food_name": "Chives"
                            }
                        ]
                    }
                ]
            }
        ],
        "matched_entries": {
            "lobster bisque with cream and chives": {
                "db_matched_item": "Soup, bisque",
                "database": "survey",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 11.7845,
                        "per_100_gram": 4.81
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 14.455,
                        "per_100_gram": 5.9
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 183.75,
                        "per_100_gram": 75.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 5.586,
                        "per_100_gram": 2.28
                    }
                },
                "micro_nutrients": {
                    "Alcohol, ethyl": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Water": {
                        "unit": "g",
                        "amount": 210.7,
                        "per_100_gram": 86.0
                    },
                    "Caffeine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Theobromine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 4.655,
                        "per_100_gram": 1.9
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 2.205,
                        "per_100_gram": 0.9
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 68.6,
                        "per_100_gram": 28.0
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 1.372,
                        "per_100_gram": 0.56
                    },
                    "Magnesium, Mg": {
                        "unit": "mg",
                        "amount": 24.5,
                        "per_100_gram": 10.0
                    },
                    "Phosphorus, P": {
                        "unit": "mg",
                        "amount": 93.1,
                        "per_100_gram": 38.0
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 338.1,
                        "per_100_gram": 138.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 585.55,
                        "per_100_gram": 239.0
                    },
                    "Zinc, Zn": {
                        "unit": "mg",
                        "amount": 6.86,
                        "per_100_gram": 2.8
                    },
                    "Copper, Cu": {
                        "unit": "mg",
                        "amount": 0.7105,
                        "per_100_gram": 0.29
                    },
                    "Selenium, Se": {
                        "unit": "µg",
                        "amount": 14.21,
                        "per_100_gram": 5.8
                    },
                    "Retinol": {
                        "unit": "µg",
                        "amount": 98.0,
                        "per_100_gram": 40.0
                    },
                    "Vitamin A, RAE": {
                        "unit": "µg",
                        "amount": 245.0,
                        "per_100_gram": 100.0
                    },
                    "Carotene, beta": {
                        "unit": "µg",
                        "amount": 1482.25,
                        "per_100_gram": 605.0
                    },
                    "Carotene, alpha": {
                        "unit": "µg",
                        "amount": 565.95,
                        "per_100_gram": 231.0
                    },
                    "Vitamin E (alpha-tocopherol)": {
                        "unit": "mg",
                        "amount": 1.078,
                        "per_100_gram": 0.44
                    },
                    "Vitamin D (D2 + D3)": {
                        "unit": "µg",
                        "amount": 0.49,
                        "per_100_gram": 0.2
                    },
                    "Cryptoxanthin, beta": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Lycopene": {
                        "unit": "µg",
                        "amount": 1114.75,
                        "per_100_gram": 455.0
                    },
                    "Lutein + zeaxanthin": {
                        "unit": "µg",
                        "amount": 137.2,
                        "per_100_gram": 56.0
                    },
                    "Vitamin C, total ascorbic acid": {
                        "unit": "mg",
                        "amount": 9.555,
                        "per_100_gram": 3.9
                    },
                    "Thiamin": {
                        "unit": "mg",
                        "amount": 0.1225,
                        "per_100_gram": 0.05
                    },
                    "Riboflavin": {
                        "unit": "mg",
                        "amount": 0.147,
                        "per_100_gram": 0.06
                    },
                    "Niacin": {
                        "unit": "mg",
                        "amount": 1.421,
                        "per_100_gram": 0.58
                    },
                    "Vitamin B-6": {
                        "unit": "mg",
                        "amount": 0.147,
                        "per_100_gram": 0.06
                    },
                    "Folate, total": {
                        "unit": "µg",
                        "amount": 34.3,
                        "per_100_gram": 14.0
                    },
                    "Vitamin B-12": {
                        "unit": "µg",
                        "amount": 1.323,
                        "per_100_gram": 0.54
                    },
                    "Choline, total": {
                        "unit": "mg",
                        "amount": 32.83,
                        "per_100_gram": 13.4
                    },
                    "Vitamin K (phylloquinone)": {
                        "unit": "µg",
                        "amount": 12.495,
                        "per_100_gram": 5.1
                    },
                    "Folic acid": {
                        "unit": "µg",
                        "amount": 9.8,
                        "per_100_gram": 4.0
                    },
                    "Folate, food": {
                        "unit": "µg",
                        "amount": 24.5,
                        "per_100_gram": 10.0
                    },
                    "Folate, DFE": {
                        "unit": "µg",
                        "amount": 41.65,
                        "per_100_gram": 17.0
                    },
                    "Vitamin E, added": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin B-12, added": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 53.9,
                        "per_100_gram": 22.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 6.1985,
                        "per_100_gram": 2.53
                    },
                    "SFA 4:0": {
                        "unit": "g",
                        "amount": 0.2205,
                        "per_100_gram": 0.09
                    },
                    "SFA 6:0": {
                        "unit": "g",
                        "amount": 0.1715,
                        "per_100_gram": 0.07
                    },
                    "SFA 8:0": {
                        "unit": "g",
                        "amount": 0.1225,
                        "per_100_gram": 0.05
                    },
                    "SFA 10:0": {
                        "unit": "g",
                        "amount": 0.2695,
                        "per_100_gram": 0.11
                    },
                    "SFA 12:0": {
                        "unit": "g",
                        "amount": 0.3185,
                        "per_100_gram": 0.13
                    },
                    "SFA 14:0": {
                        "unit": "g",
                        "amount": 1.0045,
                        "per_100_gram": 0.41
                    },
                    "SFA 16:0": {
                        "unit": "g",
                        "amount": 2.891,
                        "per_100_gram": 1.18
                    },
                    "SFA 18:0": {
                        "unit": "g",
                        "amount": 0.98,
                        "per_100_gram": 0.4
                    },
                    "MUFA 18:1": {
                        "unit": "g",
                        "amount": 2.695,
                        "per_100_gram": 1.1
                    },
                    "PUFA 18:2": {
                        "unit": "g",
                        "amount": 0.588,
                        "per_100_gram": 0.24
                    },
                    "PUFA 18:3": {
                        "unit": "g",
                        "amount": 0.098,
                        "per_100_gram": 0.04
                    },
                    "PUFA 20:4": {
                        "unit": "g",
                        "amount": 0.0245,
                        "per_100_gram": 0.01
                    },
                    "PUFA 22:6 n-3 (DHA)": {
                        "unit": "g",
                        "amount": 0.0245,
                        "per_100_gram": 0.01
                    },
                    "MUFA 16:1": {
                        "unit": "g",
                        "amount": 0.196,
                        "per_100_gram": 0.08
                    },
                    "PUFA 18:4": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 20:1": {
                        "unit": "g",
                        "amount": 0.0245,
                        "per_100_gram": 0.01
                    },
                    "PUFA 20:5 n-3 (EPA)": {
                        "unit": "g",
                        "amount": 0.049,
                        "per_100_gram": 0.02
                    },
                    "MUFA 22:1": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 22:5 n-3 (DPA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total monounsaturated": {
                        "unit": "g",
                        "amount": 2.548,
                        "per_100_gram": 1.04
                    },
                    "Fatty acids, total polyunsaturated": {
                        "unit": "g",
                        "amount": 0.9555,
                        "per_100_gram": 0.39
                    }
                },
                "ingredients": "Oysters, steamed, Flour, wheat, all-purpose, enriched, bleached, Beverages, water, tap, drinking, Cream, heavy, Vegetable oil, NFS, Salt, table, Crustaceans, lobster, northern, cooked, moist heat, Tomatoes, cooked, as ingredient, Mirepoix, cooked, as ingredient",
                "nutrition_generation_time": null
            }
        },
        "nutrition_summary": {
            "macro_nutrients": {
                "Fat": {
                    "unit": "g",
                    "amount": 11.7845
                },
                "Carbohydrate": {
                    "unit": "g",
                    "amount": 14.455
                },
                "calories": {
                    "unit": "kcal",
                    "amount": 183.75
                },
                "Protein": {
                    "unit": "g",
                    "amount": 5.586
                }
            },
            "micro_nutrients": {
                "Alcohol, ethyl": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Water": {
                    "unit": "g",
                    "amount": 210.7
                },
                "Caffeine": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Theobromine": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Total Sugars": {
                    "unit": "g",
                    "amount": 4.655
                },
                "Fiber, total dietary": {
                    "unit": "g",
                    "amount": 2.205
                },
                "Calcium, Ca": {
                    "unit": "mg",
                    "amount": 68.6
                },
                "Iron, Fe": {
                    "unit": "mg",
                    "amount": 1.372
                },
                "Magnesium, Mg": {
                    "unit": "mg",
                    "amount": 24.5
                },
                "Phosphorus, P": {
                    "unit": "mg",
                    "amount": 93.1
                },
                "Potassium, K": {
                    "unit": "mg",
                    "amount": 338.1
                },
                "Sodium, Na": {
                    "unit": "mg",
                    "amount": 585.55
                },
                "Zinc, Zn": {
                    "unit": "mg",
                    "amount": 6.86
                },
                "Copper, Cu": {
                    "unit": "mg",
                    "amount": 0.7105
                },
                "Selenium, Se": {
                    "unit": "µg",
                    "amount": 14.21
                },
                "Retinol": {
                    "unit": "µg",
                    "amount": 98.0
                },
                "Vitamin A, RAE": {
                    "unit": "µg",
                    "amount": 245.0
                },
                "Carotene, beta": {
                    "unit": "µg",
                    "amount": 1482.25
                },
                "Carotene, alpha": {
                    "unit": "µg",
                    "amount": 565.95
                },
                "Vitamin E (alpha-tocopherol)": {
                    "unit": "mg",
                    "amount": 1.078
                },
                "Vitamin D (D2 + D3)": {
                    "unit": "µg",
                    "amount": 0.49
                },
                "Cryptoxanthin, beta": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Lycopene": {
                    "unit": "µg",
                    "amount": 1114.75
                },
                "Lutein + zeaxanthin": {
                    "unit": "µg",
                    "amount": 137.2
                },
                "Vitamin C, total ascorbic acid": {
                    "unit": "mg",
                    "amount": 9.555
                },
                "Thiamin": {
                    "unit": "mg",
                    "amount": 0.1225
                },
                "Riboflavin": {
                    "unit": "mg",
                    "amount": 0.147
                },
                "Niacin": {
                    "unit": "mg",
                    "amount": 1.421
                },
                "Vitamin B-6": {
                    "unit": "mg",
                    "amount": 0.147
                },
                "Folate, total": {
                    "unit": "µg",
                    "amount": 34.3
                },
                "Vitamin B-12": {
                    "unit": "µg",
                    "amount": 1.323
                },
                "Choline, total": {
                    "unit": "mg",
                    "amount": 32.83
                },
                "Vitamin K (phylloquinone)": {
                    "unit": "µg",
                    "amount": 12.495
                },
                "Folic acid": {
                    "unit": "µg",
                    "amount": 9.8
                },
                "Folate, food": {
                    "unit": "µg",
                    "amount": 24.5
                },
                "Folate, DFE": {
                    "unit": "µg",
                    "amount": 41.65
                },
                "Vitamin E, added": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Vitamin B-12, added": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Cholesterol": {
                    "unit": "mg",
                    "amount": 53.9
                },
                "Fatty acids, total saturated": {
                    "unit": "g",
                    "amount": 6.1985
                },
                "SFA 4:0": {
                    "unit": "g",
                    "amount": 0.2205
                },
                "SFA 6:0": {
                    "unit": "g",
                    "amount": 0.1715
                },
                "SFA 8:0": {
                    "unit": "g",
                    "amount": 0.1225
                },
                "SFA 10:0": {
                    "unit": "g",
                    "amount": 0.2695
                },
                "SFA 12:0": {
                    "unit": "g",
                    "amount": 0.3185
                },
                "SFA 14:0": {
                    "unit": "g",
                    "amount": 1.0045
                },
                "SFA 16:0": {
                    "unit": "g",
                    "amount": 2.891
                },
                "SFA 18:0": {
                    "unit": "g",
                    "amount": 0.98
                },
                "MUFA 18:1": {
                    "unit": "g",
                    "amount": 2.695
                },
                "PUFA 18:2": {
                    "unit": "g",
                    "amount": 0.588
                },
                "PUFA 18:3": {
                    "unit": "g",
                    "amount": 0.098
                },
                "PUFA 20:4": {
                    "unit": "g",
                    "amount": 0.0245
                },
                "PUFA 22:6 n-3 (DHA)": {
                    "unit": "g",
                    "amount": 0.0245
                },
                "MUFA 16:1": {
                    "unit": "g",
                    "amount": 0.196
                },
                "PUFA 18:4": {
                    "unit": "g",
                    "amount": 0.0
                },
                "MUFA 20:1": {
                    "unit": "g",
                    "amount": 0.0245
                },
                "PUFA 20:5 n-3 (EPA)": {
                    "unit": "g",
                    "amount": 0.049
                },
                "MUFA 22:1": {
                    "unit": "g",
                    "amount": 0.0
                },
                "PUFA 22:5 n-3 (DPA)": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Fatty acids, total monounsaturated": {
                    "unit": "g",
                    "amount": 2.548
                },
                "Fatty acids, total polyunsaturated": {
                    "unit": "g",
                    "amount": 0.9555
                }
            }
        }
    },
    "image_processing_time": 12.154091471998981,
    "search_time": 0.7623659380005847,
    "summary_time": 0.0008455120005237404
},
{
    "summary": {
        "identified_foods": [
            {
                "food_name": "barbecue pork ribs",
                "portion_type": "plate",
                "portion_quantity": 1,
                "gram_weight": 350,
                "usda_food_name": "Pork ribs, barbecue, cooked",
                "ingredients": [
                    {
                        "ingredient_name": "pork ribs",
                        "portion_type": "gram",
                        "portion_quantity": 300,
                        "gram_weight": 300
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "grilled beef ribs",
                        "portion_quantity": 1,
                        "portion_type": "plate",
                        "gram_weight": 350,
                        "usda_food_name": "Beef, short ribs, boneless, grilled",
                        "ingredients": [
                            {
                                "ingredient_name": "Beef ribs",
                                "portion_type": "gram",
                                "portion_quantity": 300,
                                "gram_weight": 300,
                                "usda_food_name": "Beef, short ribs, boneless, grilled"
                            },
                            {
                                "ingredient_name": "Barbecue sauce",
                                "portion_type": "gram",
                                "portion_quantity": 50,
                                "gram_weight": 50
                            }
                        ]
                    },
                    {
                        "food_name": "smoked pork ribs",
                        "portion_quantity": 1,
                        "portion_type": "plate",
                        "gram_weight": 340,
                        "usda_food_name": "Pork, ribs, smoked",
                        "ingredients": [
                            {
                                "ingredient_name": "Pork ribs",
                                "portion_type": "gram",
                                "portion_quantity": 300,
                                "gram_weight": 300,
                                "usda_food_name": "Pork, ribs, smoked"
                            },
                            {
                                "ingredient_name": "Barbecue sauce",
                                "portion_type": "gram",
                                "portion_quantity": 40,
                                "gram_weight": 40
                            }
                        ]
                    },
                    {
                        "food_name": "grilled chicken wings",
                        "portion_quantity": 10,
                        "portion_type": "piece",
                        "gram_weight": 320,
                        "usda_food_name": "Chicken, wings, grilled",
                        "ingredients": [
                            {
                                "ingredient_name": "Chicken wings",
                                "portion_type": "piece",
                                "portion_quantity": 10,
                                "gram_weight": 300,
                                "usda_food_name": "Chicken, wings, grilled"
                            },
                            {
                                "ingredient_name": "Barbecue sauce",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20
                            }
                        ]
                    },
                    {
                        "food_name": "barbecue beef brisket",
                        "portion_quantity": 1,
                        "portion_type": "plate",
                        "gram_weight": 330,
                        "usda_food_name": "Beef, brisket, cooked, braised",
                        "ingredients": [
                            {
                                "ingredient_name": "Beef brisket",
                                "portion_type": "gram",
                                "portion_quantity": 300,
                                "gram_weight": 300,
                                "usda_food_name": "Beef, brisket, cooked, braised"
                            },
                            {
                                "ingredient_name": "Barbecue sauce",
                                "portion_type": "gram",
                                "portion_quantity": 30,
                                "gram_weight": 30
                            }
                        ]
                    },
                    {
                        "food_name": "barbecue pork chops",
                        "portion_quantity": 2,
                        "portion_type": "piece",
                        "gram_weight": 320,
                        "usda_food_name": "Pork, loin, center rib (chops), cooked, grilled",
                        "ingredients": [
                            {
                                "ingredient_name": "Pork chops",
                                "portion_type": "piece",
                                "portion_quantity": 2,
                                "gram_weight": 300,
                                "usda_food_name": "Pork, loin, center rib (chops), cooked, grilled"
                            },
                            {
                                "ingredient_name": "Barbecue sauce",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20
                            }
                        ]
                    }
                ]
            },
            {
                "food_name": "french fries",
                "portion_type": "cup",
                "portion_quantity": 1,
                "gram_weight": 117,
                "usda_food_name": "Potatoes, french fried, frozen, oven-heated",
                "ingredients": [
                    {
                        "ingredient_name": "potato",
                        "portion_type": "gram",
                        "portion_quantity": 120,
                        "gram_weight": 120,
                        "usda_food_name": "Potatoes, fried, french fries"
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "potato wedges",
                        "portion_quantity": 1,
                        "portion_type": "plate",
                        "gram_weight": 150,
                        "usda_food_name": "Potatoes, wedges, frozen, fried, cooked, salted",
                        "ingredients": [
                            {
                                "ingredient_name": "potato",
                                "portion_type": "gram",
                                "portion_quantity": 120,
                                "gram_weight": 120,
                                "usda_food_name": "Potatoes, raw"
                            },
                            {
                                "ingredient_name": "oil",
                                "portion_type": "gram",
                                "portion_quantity": 30,
                                "gram_weight": 30,
                                "usda_food_name": "Oil, vegetable"
                            }
                        ]
                    },
                    {
                        "food_name": "sweet potato fries",
                        "portion_quantity": 1,
                        "portion_type": "plate",
                        "gram_weight": 140,
                        "usda_food_name": "Sweet potatoes, fried",
                        "ingredients": [
                            {
                                "ingredient_name": "sweet potato",
                                "portion_type": "gram",
                                "portion_quantity": 120,
                                "gram_weight": 120,
                                "usda_food_name": "Sweet potatoes, raw"
                            },
                            {
                                "ingredient_name": "oil",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20,
                                "usda_food_name": "Oil, vegetable"
                            }
                        ]
                    },
                    {
                        "food_name": "shoestring fries",
                        "portion_quantity": 1,
                        "portion_type": "plate",
                        "gram_weight": 130,
                        "usda_food_name": "Potatoes, shoestring, fried, salted",
                        "ingredients": [
                            {
                                "ingredient_name": "potato",
                                "portion_type": "gram",
                                "portion_quantity": 110,
                                "gram_weight": 110,
                                "usda_food_name": "Potatoes, raw"
                            },
                            {
                                "ingredient_name": "oil",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20,
                                "usda_food_name": "Oil, vegetable"
                            }
                        ]
                    },
                    {
                        "food_name": "curly fries",
                        "portion_quantity": 1,
                        "portion_type": "plate",
                        "gram_weight": 160,
                        "usda_food_name": "Potatoes, curly fries, fried, salted",
                        "ingredients": [
                            {
                                "ingredient_name": "potato",
                                "portion_type": "gram",
                                "portion_quantity": 130,
                                "gram_weight": 130,
                                "usda_food_name": "Potatoes, raw"
                            },
                            {
                                "ingredient_name": "oil",
                                "portion_type": "gram",
                                "portion_quantity": 30,
                                "gram_weight": 30,
                                "usda_food_name": "Oil, vegetable"
                            }
                        ]
                    },
                    {
                        "food_name": "steak fries",
                        "portion_quantity": 1,
                        "portion_type": "plate",
                        "gram_weight": 170,
                        "usda_food_name": "Potatoes, steak fries, fried, salted",
                        "ingredients": [
                            {
                                "ingredient_name": "potato",
                                "portion_type": "gram",
                                "portion_quantity": 140,
                                "gram_weight": 140,
                                "usda_food_name": "Potatoes, raw"
                            },
                            {
                                "ingredient_name": "oil",
                                "portion_type": "gram",
                                "portion_quantity": 30,
                                "gram_weight": 30,
                                "usda_food_name": "Oil, vegetable"
                            }
                        ]
                    }
                ]
            }
        ],
        "matched_entries": {
            "french fries": {
                "db_matched_item": "Potato, french fries, from frozen, fried",
                "database": "survey",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 16.497,
                        "per_100_gram": 14.1
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 27.144,
                        "per_100_gram": 23.2
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 263.25,
                        "per_100_gram": 225.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 2.925,
                        "per_100_gram": 2.5
                    }
                },
                "micro_nutrients": {
                    "Alcohol, ethyl": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Water": {
                        "unit": "g",
                        "amount": 68.562,
                        "per_100_gram": 58.6
                    },
                    "Caffeine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Theobromine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 0.3978,
                        "per_100_gram": 0.34
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 2.106,
                        "per_100_gram": 1.8
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 12.87,
                        "per_100_gram": 11.0
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 0.6201,
                        "per_100_gram": 0.53
                    },
                    "Magnesium, Mg": {
                        "unit": "mg",
                        "amount": 25.74,
                        "per_100_gram": 22.0
                    },
                    "Phosphorus, P": {
                        "unit": "mg",
                        "amount": 92.43,
                        "per_100_gram": 79.0
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 508.95,
                        "per_100_gram": 435.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 345.15,
                        "per_100_gram": 295.0
                    },
                    "Zinc, Zn": {
                        "unit": "mg",
                        "amount": 0.3744,
                        "per_100_gram": 0.32
                    },
                    "Copper, Cu": {
                        "unit": "mg",
                        "amount": 0.117,
                        "per_100_gram": 0.1
                    },
                    "Selenium, Se": {
                        "unit": "µg",
                        "amount": 0.468,
                        "per_100_gram": 0.4
                    },
                    "Retinol": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin A, RAE": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Carotene, beta": {
                        "unit": "µg",
                        "amount": 3.51,
                        "per_100_gram": 3.0
                    },
                    "Carotene, alpha": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin E (alpha-tocopherol)": {
                        "unit": "mg",
                        "amount": 2.4336,
                        "per_100_gram": 2.08
                    },
                    "Vitamin D (D2 + D3)": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cryptoxanthin, beta": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Lycopene": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Lutein + zeaxanthin": {
                        "unit": "µg",
                        "amount": 17.55,
                        "per_100_gram": 15.0
                    },
                    "Vitamin C, total ascorbic acid": {
                        "unit": "mg",
                        "amount": 9.126,
                        "per_100_gram": 7.8
                    },
                    "Thiamin": {
                        "unit": "mg",
                        "amount": 0.1404,
                        "per_100_gram": 0.12
                    },
                    "Riboflavin": {
                        "unit": "mg",
                        "amount": 0.0351,
                        "per_100_gram": 0.03
                    },
                    "Niacin": {
                        "unit": "mg",
                        "amount": 2.2113,
                        "per_100_gram": 1.89
                    },
                    "Vitamin B-6": {
                        "unit": "mg",
                        "amount": 0.2808,
                        "per_100_gram": 0.24
                    },
                    "Folate, total": {
                        "unit": "µg",
                        "amount": 24.57,
                        "per_100_gram": 21.0
                    },
                    "Vitamin B-12": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Choline, total": {
                        "unit": "mg",
                        "amount": 25.272,
                        "per_100_gram": 21.6
                    },
                    "Vitamin K (phylloquinone)": {
                        "unit": "µg",
                        "amount": 18.603,
                        "per_100_gram": 15.9
                    },
                    "Folic acid": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Folate, food": {
                        "unit": "µg",
                        "amount": 24.57,
                        "per_100_gram": 21.0
                    },
                    "Folate, DFE": {
                        "unit": "µg",
                        "amount": 24.57,
                        "per_100_gram": 21.0
                    },
                    "Vitamin E, added": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin B-12, added": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 2.3283,
                        "per_100_gram": 1.99
                    },
                    "SFA 4:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 6:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 8:0": {
                        "unit": "g",
                        "amount": 0.0117,
                        "per_100_gram": 0.01
                    },
                    "SFA 10:0": {
                        "unit": "g",
                        "amount": 0.0234,
                        "per_100_gram": 0.02
                    },
                    "SFA 12:0": {
                        "unit": "g",
                        "amount": 0.0117,
                        "per_100_gram": 0.01
                    },
                    "SFA 14:0": {
                        "unit": "g",
                        "amount": 0.0234,
                        "per_100_gram": 0.02
                    },
                    "SFA 16:0": {
                        "unit": "g",
                        "amount": 1.6614,
                        "per_100_gram": 1.42
                    },
                    "SFA 18:0": {
                        "unit": "g",
                        "amount": 0.468,
                        "per_100_gram": 0.4
                    },
                    "MUFA 18:1": {
                        "unit": "g",
                        "amount": 6.3297,
                        "per_100_gram": 5.41
                    },
                    "PUFA 18:2": {
                        "unit": "g",
                        "amount": 4.9608,
                        "per_100_gram": 4.24
                    },
                    "PUFA 18:3": {
                        "unit": "g",
                        "amount": 0.7137,
                        "per_100_gram": 0.61
                    },
                    "PUFA 20:4": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 22:6 n-3 (DHA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 16:1": {
                        "unit": "g",
                        "amount": 0.0468,
                        "per_100_gram": 0.04
                    },
                    "PUFA 18:4": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 20:1": {
                        "unit": "g",
                        "amount": 0.117,
                        "per_100_gram": 0.1
                    },
                    "PUFA 20:5 n-3 (EPA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 22:1": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 22:5 n-3 (DPA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total monounsaturated": {
                        "unit": "g",
                        "amount": 6.5052,
                        "per_100_gram": 5.56
                    },
                    "Fatty acids, total polyunsaturated": {
                        "unit": "g",
                        "amount": 5.6862,
                        "per_100_gram": 4.86
                    }
                },
                "ingredients": "Vegetable oil, NFS, Potatoes, french fried, all types, salt added in processing, frozen, home-prepared, oven heated",
                "nutrition_generation_time": null
            },
            "barbecue pork ribs": {
                "db_matched_item": "Pork, ribs",
                "database": "survey",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 52.85,
                        "per_100_gram": 15.1
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 42.35,
                        "per_100_gram": 12.1
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 889.0,
                        "per_100_gram": 254.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 56.7,
                        "per_100_gram": 16.2
                    }
                },
                "micro_nutrients": {
                    "Alcohol, ethyl": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Water": {
                        "unit": "g",
                        "amount": 190.4,
                        "per_100_gram": 54.4
                    },
                    "Caffeine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Theobromine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 34.615,
                        "per_100_gram": 9.89
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 1.05,
                        "per_100_gram": 0.3
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 147.0,
                        "per_100_gram": 42.0
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 2.905,
                        "per_100_gram": 0.83
                    },
                    "Magnesium, Mg": {
                        "unit": "mg",
                        "amount": 56.0,
                        "per_100_gram": 16.0
                    },
                    "Phosphorus, P": {
                        "unit": "mg",
                        "amount": 423.5,
                        "per_100_gram": 121.0
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 826.0,
                        "per_100_gram": 236.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 2373.0,
                        "per_100_gram": 678.0
                    },
                    "Zinc, Zn": {
                        "unit": "mg",
                        "amount": 7.63,
                        "per_100_gram": 2.18
                    },
                    "Copper, Cu": {
                        "unit": "mg",
                        "amount": 0.35,
                        "per_100_gram": 0.1
                    },
                    "Selenium, Se": {
                        "unit": "µg",
                        "amount": 79.45,
                        "per_100_gram": 22.7
                    },
                    "Retinol": {
                        "unit": "µg",
                        "amount": 14.0,
                        "per_100_gram": 4.0
                    },
                    "Vitamin A, RAE": {
                        "unit": "µg",
                        "amount": 24.5,
                        "per_100_gram": 7.0
                    },
                    "Carotene, beta": {
                        "unit": "µg",
                        "amount": 140.0,
                        "per_100_gram": 40.0
                    },
                    "Carotene, alpha": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin E (alpha-tocopherol)": {
                        "unit": "mg",
                        "amount": 1.435,
                        "per_100_gram": 0.41
                    },
                    "Vitamin D (D2 + D3)": {
                        "unit": "µg",
                        "amount": 2.8,
                        "per_100_gram": 0.8
                    },
                    "Cryptoxanthin, beta": {
                        "unit": "µg",
                        "amount": 3.5,
                        "per_100_gram": 1.0
                    },
                    "Lycopene": {
                        "unit": "µg",
                        "amount": 4725.0,
                        "per_100_gram": 1350.0
                    },
                    "Lutein + zeaxanthin": {
                        "unit": "µg",
                        "amount": 91.0,
                        "per_100_gram": 26.0
                    },
                    "Vitamin C, total ascorbic acid": {
                        "unit": "mg",
                        "amount": 0.7,
                        "per_100_gram": 0.2
                    },
                    "Thiamin": {
                        "unit": "mg",
                        "amount": 1.155,
                        "per_100_gram": 0.33
                    },
                    "Riboflavin": {
                        "unit": "mg",
                        "amount": 0.875,
                        "per_100_gram": 0.25
                    },
                    "Niacin": {
                        "unit": "mg",
                        "amount": 19.18,
                        "per_100_gram": 5.48
                    },
                    "Vitamin B-6": {
                        "unit": "mg",
                        "amount": 1.085,
                        "per_100_gram": 0.31
                    },
                    "Folate, total": {
                        "unit": "µg",
                        "amount": 3.5,
                        "per_100_gram": 1.0
                    },
                    "Vitamin B-12": {
                        "unit": "µg",
                        "amount": 1.785,
                        "per_100_gram": 0.51
                    },
                    "Choline, total": {
                        "unit": "mg",
                        "amount": 198.45,
                        "per_100_gram": 56.7
                    },
                    "Vitamin K (phylloquinone)": {
                        "unit": "µg",
                        "amount": 1.75,
                        "per_100_gram": 0.5
                    },
                    "Folic acid": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Folate, food": {
                        "unit": "µg",
                        "amount": 3.5,
                        "per_100_gram": 1.0
                    },
                    "Folate, DFE": {
                        "unit": "µg",
                        "amount": 3.5,
                        "per_100_gram": 1.0
                    },
                    "Vitamin E, added": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin B-12, added": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 203.0,
                        "per_100_gram": 58.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 19.005,
                        "per_100_gram": 5.43
                    },
                    "SFA 4:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 6:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 8:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 10:0": {
                        "unit": "g",
                        "amount": 0.07,
                        "per_100_gram": 0.02
                    },
                    "SFA 12:0": {
                        "unit": "g",
                        "amount": 0.035,
                        "per_100_gram": 0.01
                    },
                    "SFA 14:0": {
                        "unit": "g",
                        "amount": 0.7,
                        "per_100_gram": 0.2
                    },
                    "SFA 16:0": {
                        "unit": "g",
                        "amount": 11.62,
                        "per_100_gram": 3.32
                    },
                    "SFA 18:0": {
                        "unit": "g",
                        "amount": 6.265,
                        "per_100_gram": 1.79
                    },
                    "MUFA 18:1": {
                        "unit": "g",
                        "amount": 21.175,
                        "per_100_gram": 6.05
                    },
                    "PUFA 18:2": {
                        "unit": "g",
                        "amount": 7.7,
                        "per_100_gram": 2.2
                    },
                    "PUFA 18:3": {
                        "unit": "g",
                        "amount": 0.385,
                        "per_100_gram": 0.11
                    },
                    "PUFA 20:4": {
                        "unit": "g",
                        "amount": 0.21,
                        "per_100_gram": 0.06
                    },
                    "PUFA 22:6 n-3 (DHA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 16:1": {
                        "unit": "g",
                        "amount": 1.085,
                        "per_100_gram": 0.31
                    },
                    "PUFA 18:4": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 20:1": {
                        "unit": "g",
                        "amount": 0.385,
                        "per_100_gram": 0.11
                    },
                    "PUFA 20:5 n-3 (EPA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 22:1": {
                        "unit": "g",
                        "amount": 0.035,
                        "per_100_gram": 0.01
                    },
                    "PUFA 22:5 n-3 (DPA)": {
                        "unit": "g",
                        "amount": 0.035,
                        "per_100_gram": 0.01
                    },
                    "Fatty acids, total monounsaturated": {
                        "unit": "g",
                        "amount": 22.68,
                        "per_100_gram": 6.48
                    },
                    "Fatty acids, total polyunsaturated": {
                        "unit": "g",
                        "amount": 8.68,
                        "per_100_gram": 2.48
                    }
                },
                "ingredients": "Pork, fresh, backribs, separable lean and fat, cooked, roasted, Salt, table, Sauce, barbecue",
                "nutrition_generation_time": null
            }
        },
        "nutrition_summary": {
            "macro_nutrients": {
                "Fat": {
                    "unit": "g",
                    "amount": 69.347
                },
                "Carbohydrate": {
                    "unit": "g",
                    "amount": 69.494
                },
                "calories": {
                    "unit": "kcal",
                    "amount": 1152.25
                },
                "Protein": {
                    "unit": "g",
                    "amount": 59.625
                }
            },
            "micro_nutrients": {
                "Alcohol, ethyl": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Water": {
                    "unit": "g",
                    "amount": 258.962
                },
                "Caffeine": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Theobromine": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Total Sugars": {
                    "unit": "g",
                    "amount": 35.0128
                },
                "Fiber, total dietary": {
                    "unit": "g",
                    "amount": 3.156
                },
                "Calcium, Ca": {
                    "unit": "mg",
                    "amount": 159.87
                },
                "Iron, Fe": {
                    "unit": "mg",
                    "amount": 3.5251
                },
                "Magnesium, Mg": {
                    "unit": "mg",
                    "amount": 81.74
                },
                "Phosphorus, P": {
                    "unit": "mg",
                    "amount": 515.93
                },
                "Potassium, K": {
                    "unit": "mg",
                    "amount": 1334.95
                },
                "Sodium, Na": {
                    "unit": "mg",
                    "amount": 2718.15
                },
                "Zinc, Zn": {
                    "unit": "mg",
                    "amount": 8.0044
                },
                "Copper, Cu": {
                    "unit": "mg",
                    "amount": 0.467
                },
                "Selenium, Se": {
                    "unit": "µg",
                    "amount": 79.918
                },
                "Retinol": {
                    "unit": "µg",
                    "amount": 14.0
                },
                "Vitamin A, RAE": {
                    "unit": "µg",
                    "amount": 24.5
                },
                "Carotene, beta": {
                    "unit": "µg",
                    "amount": 143.51
                },
                "Carotene, alpha": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Vitamin E (alpha-tocopherol)": {
                    "unit": "mg",
                    "amount": 3.8686
                },
                "Vitamin D (D2 + D3)": {
                    "unit": "µg",
                    "amount": 2.8
                },
                "Cryptoxanthin, beta": {
                    "unit": "µg",
                    "amount": 3.5
                },
                "Lycopene": {
                    "unit": "µg",
                    "amount": 4725.0
                },
                "Lutein + zeaxanthin": {
                    "unit": "µg",
                    "amount": 108.55
                },
                "Vitamin C, total ascorbic acid": {
                    "unit": "mg",
                    "amount": 9.826
                },
                "Thiamin": {
                    "unit": "mg",
                    "amount": 1.2954
                },
                "Riboflavin": {
                    "unit": "mg",
                    "amount": 0.9101
                },
                "Niacin": {
                    "unit": "mg",
                    "amount": 21.3913
                },
                "Vitamin B-6": {
                    "unit": "mg",
                    "amount": 1.3658
                },
                "Folate, total": {
                    "unit": "µg",
                    "amount": 28.07
                },
                "Vitamin B-12": {
                    "unit": "µg",
                    "amount": 1.785
                },
                "Choline, total": {
                    "unit": "mg",
                    "amount": 223.722
                },
                "Vitamin K (phylloquinone)": {
                    "unit": "µg",
                    "amount": 20.353
                },
                "Folic acid": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Folate, food": {
                    "unit": "µg",
                    "amount": 28.07
                },
                "Folate, DFE": {
                    "unit": "µg",
                    "amount": 28.07
                },
                "Vitamin E, added": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Vitamin B-12, added": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Cholesterol": {
                    "unit": "mg",
                    "amount": 203.0
                },
                "Fatty acids, total saturated": {
                    "unit": "g",
                    "amount": 21.3333
                },
                "SFA 4:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 6:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 8:0": {
                    "unit": "g",
                    "amount": 0.0117
                },
                "SFA 10:0": {
                    "unit": "g",
                    "amount": 0.0934
                },
                "SFA 12:0": {
                    "unit": "g",
                    "amount": 0.0467
                },
                "SFA 14:0": {
                    "unit": "g",
                    "amount": 0.7234
                },
                "SFA 16:0": {
                    "unit": "g",
                    "amount": 13.2814
                },
                "SFA 18:0": {
                    "unit": "g",
                    "amount": 6.733
                },
                "MUFA 18:1": {
                    "unit": "g",
                    "amount": 27.5047
                },
                "PUFA 18:2": {
                    "unit": "g",
                    "amount": 12.6608
                },
                "PUFA 18:3": {
                    "unit": "g",
                    "amount": 1.0987
                },
                "PUFA 20:4": {
                    "unit": "g",
                    "amount": 0.21
                },
                "PUFA 22:6 n-3 (DHA)": {
                    "unit": "g",
                    "amount": 0.0
                },
                "MUFA 16:1": {
                    "unit": "g",
                    "amount": 1.1318
                },
                "PUFA 18:4": {
                    "unit": "g",
                    "amount": 0.0
                },
                "MUFA 20:1": {
                    "unit": "g",
                    "amount": 0.502
                },
                "PUFA 20:5 n-3 (EPA)": {
                    "unit": "g",
                    "amount": 0.0
                },
                "MUFA 22:1": {
                    "unit": "g",
                    "amount": 0.035
                },
                "PUFA 22:5 n-3 (DPA)": {
                    "unit": "g",
                    "amount": 0.035
                },
                "Fatty acids, total monounsaturated": {
                    "unit": "g",
                    "amount": 29.1852
                },
                "Fatty acids, total polyunsaturated": {
                    "unit": "g",
                    "amount": 14.3662
                }
            }
        }
    },
    "image_processing_time": 9.233368963999965,
    "search_time": 1.668447930000184,
    "summary_time": 0.0014057589996809838
},
{
    "summary": {
        "identified_foods": [
            {
                "food_name": "shrimp spring rolls",
                "portion_type": "piece",
                "portion_quantity": 3,
                "gram_weight": 150,
                "ingredients": [
                    {
                        "ingredient_name": "shrimp",
                        "portion_type": "piece",
                        "portion_quantity": 6,
                        "gram_weight": 90,
                        "usda_food_name": "Shrimp, cooked, moist heat"
                    },
                    {
                        "ingredient_name": "rice paper",
                        "portion_type": "piece",
                        "portion_quantity": 3,
                        "gram_weight": 45
                    },
                    {
                        "ingredient_name": "lettuce",
                        "portion_type": "gram",
                        "portion_quantity": 30,
                        "gram_weight": 30,
                        "usda_food_name": "Lettuce, raw"
                    },
                    {
                        "ingredient_name": "mint",
                        "portion_type": "gram",
                        "portion_quantity": 5,
                        "gram_weight": 5,
                        "usda_food_name": "Mint, raw"
                    },
                    {
                        "ingredient_name": "vermicelli noodles",
                        "portion_type": "gram",
                        "portion_quantity": 40,
                        "gram_weight": 40
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "vegetable spring rolls",
                        "portion_quantity": 3,
                        "portion_type": "piece",
                        "gram_weight": 150,
                        "usda_food_name": "Spring Rolls, vegetable",
                        "ingredients": [
                            {
                                "ingredient_name": "Rice paper wrapper",
                                "portion_type": "piece",
                                "portion_quantity": 3,
                                "gram_weight": 45
                            },
                            {
                                "ingredient_name": "Lettuce",
                                "portion_type": "gram",
                                "portion_quantity": 30,
                                "gram_weight": 30
                            },
                            {
                                "ingredient_name": "Carrot",
                                "portion_type": "gram",
                                "portion_quantity": 30,
                                "gram_weight": 30
                            },
                            {
                                "ingredient_name": "Cucumber",
                                "portion_type": "gram",
                                "portion_quantity": 30,
                                "gram_weight": 30
                            },
                            {
                                "ingredient_name": "Rice vermicelli",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15
                            }
                        ]
                    },
                    {
                        "food_name": "shrimp egg rolls",
                        "portion_quantity": 2,
                        "portion_type": "piece",
                        "gram_weight": 180,
                        "usda_food_name": "Egg roll, shrimp",
                        "ingredients": [
                            {
                                "ingredient_name": "Shrimp",
                                "portion_type": "gram",
                                "portion_quantity": 50,
                                "gram_weight": 50
                            },
                            {
                                "ingredient_name": "Cabbage",
                                "portion_type": "gram",
                                "portion_quantity": 40,
                                "gram_weight": 40
                            },
                            {
                                "ingredient_name": "Carrot",
                                "portion_type": "gram",
                                "portion_quantity": 30,
                                "gram_weight": 30
                            },
                            {
                                "ingredient_name": "Egg roll wrapper",
                                "portion_type": "piece",
                                "portion_quantity": 2,
                                "gram_weight": 60
                            },
                            {
                                "ingredient_name": "Oil (fried)",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 15
                            }
                        ]
                    },
                    {
                        "food_name": "tofu spring rolls",
                        "portion_quantity": 3,
                        "portion_type": "piece",
                        "gram_weight": 160,
                        "usda_food_name": "Spring Rolls, tofu",
                        "ingredients": [
                            {
                                "ingredient_name": "Rice paper wrapper",
                                "portion_type": "piece",
                                "portion_quantity": 3,
                                "gram_weight": 45
                            },
                            {
                                "ingredient_name": "Tofu",
                                "portion_type": "gram",
                                "portion_quantity": 60,
                                "gram_weight": 60
                            },
                            {
                                "ingredient_name": "Lettuce",
                                "portion_type": "gram",
                                "portion_quantity": 30,
                                "gram_weight": 30
                            },
                            {
                                "ingredient_name": "Carrot",
                                "portion_type": "gram",
                                "portion_quantity": 30,
                                "gram_weight": 30
                            },
                            {
                                "ingredient_name": "Rice vermicelli",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15
                            }
                        ]
                    },
                    {
                        "food_name": "fried shrimp spring rolls",
                        "portion_quantity": 3,
                        "portion_type": "piece",
                        "gram_weight": 200,
                        "usda_food_name": "Spring Rolls, fried shrimp",
                        "ingredients": [
                            {
                                "ingredient_name": "Shrimp",
                                "portion_type": "gram",
                                "portion_quantity": 50,
                                "gram_weight": 50
                            },
                            {
                                "ingredient_name": "Cabbage",
                                "portion_type": "gram",
                                "portion_quantity": 40,
                                "gram_weight": 40
                            },
                            {
                                "ingredient_name": "Carrot",
                                "portion_type": "gram",
                                "portion_quantity": 30,
                                "gram_weight": 30
                            },
                            {
                                "ingredient_name": "Egg roll wrapper",
                                "portion_type": "piece",
                                "portion_quantity": 3,
                                "gram_weight": 90
                            },
                            {
                                "ingredient_name": "Oil (fried)",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 15
                            }
                        ]
                    },
                    {
                        "food_name": "pork spring rolls",
                        "portion_quantity": 3,
                        "portion_type": "piece",
                        "gram_weight": 170,
                        "usda_food_name": "Spring Rolls, pork",
                        "ingredients": [
                            {
                                "ingredient_name": "Pork",
                                "portion_type": "gram",
                                "portion_quantity": 60,
                                "gram_weight": 60
                            },
                            {
                                "ingredient_name": "Rice paper wrapper",
                                "portion_type": "piece",
                                "portion_quantity": 3,
                                "gram_weight": 45
                            },
                            {
                                "ingredient_name": "Lettuce",
                                "portion_type": "gram",
                                "portion_quantity": 30,
                                "gram_weight": 30
                            },
                            {
                                "ingredient_name": "Carrot",
                                "portion_type": "gram",
                                "portion_quantity": 30,
                                "gram_weight": 30
                            },
                            {
                                "ingredient_name": "Rice vermicelli",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15
                            }
                        ]
                    }
                ]
            },
            {
                "food_name": "peanut dipping sauce",
                "portion_type": "cup",
                "portion_quantity": 0.25,
                "gram_weight": 60,
                "ingredients": [
                    {
                        "ingredient_name": "peanut butter",
                        "portion_type": "tablespoon",
                        "portion_quantity": 2,
                        "gram_weight": 32,
                        "usda_food_name": "Peanut butter, smooth style"
                    },
                    {
                        "ingredient_name": "crushed peanut",
                        "portion_type": "teaspoon",
                        "portion_quantity": 1,
                        "gram_weight": 5,
                        "usda_food_name": "Peanuts, roasted, without salt"
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "hoisin sauce",
                        "portion_quantity": 3,
                        "portion_type": "tablespoon",
                        "gram_weight": 45,
                        "usda_food_name": "Hoisin sauce",
                        "ingredients": [
                            {
                                "ingredient_name": "soybeans",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20,
                                "usda_food_name": "Soybeans, mature seeds, cooked, boiled, without salt"
                            },
                            {
                                "ingredient_name": "sugar",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15,
                                "usda_food_name": "Sugar, granulated"
                            },
                            {
                                "ingredient_name": "vinegar",
                                "portion_type": "gram",
                                "portion_quantity": 5,
                                "gram_weight": 5,
                                "usda_food_name": "Vinegar, white"
                            },
                            {
                                "ingredient_name": "garlic",
                                "portion_type": "gram",
                                "portion_quantity": 5,
                                "gram_weight": 5,
                                "usda_food_name": "Garlic, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "sweet chili sauce",
                        "portion_quantity": 3,
                        "portion_type": "tablespoon",
                        "gram_weight": 50,
                        "usda_food_name": "Sweet chili sauce",
                        "ingredients": [
                            {
                                "ingredient_name": "red chili",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15,
                                "usda_food_name": "Chili peppers, red, raw"
                            },
                            {
                                "ingredient_name": "sugar",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20,
                                "usda_food_name": "Sugar, granulated"
                            },
                            {
                                "ingredient_name": "vinegar",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10,
                                "usda_food_name": "Vinegar, white"
                            },
                            {
                                "ingredient_name": "garlic",
                                "portion_type": "gram",
                                "portion_quantity": 5,
                                "gram_weight": 5,
                                "usda_food_name": "Garlic, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "tahini sauce",
                        "portion_quantity": 3,
                        "portion_type": "tablespoon",
                        "gram_weight": 45,
                        "usda_food_name": "Tahini",
                        "ingredients": [
                            {
                                "ingredient_name": "sesame seeds",
                                "portion_type": "gram",
                                "portion_quantity": 30,
                                "gram_weight": 30,
                                "usda_food_name": "Sesame seeds"
                            },
                            {
                                "ingredient_name": "olive oil",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10,
                                "usda_food_name": "Olive oil"
                            },
                            {
                                "ingredient_name": "lemon juice",
                                "portion_type": "gram",
                                "portion_quantity": 5,
                                "gram_weight": 5,
                                "usda_food_name": "Lemon juice"
                            }
                        ]
                    },
                    {
                        "food_name": "almond butter sauce",
                        "portion_quantity": 3,
                        "portion_type": "tablespoon",
                        "gram_weight": 48,
                        "ingredients": [
                            {
                                "ingredient_name": "almond butter",
                                "portion_type": "gram",
                                "portion_quantity": 35,
                                "gram_weight": 35
                            },
                            {
                                "ingredient_name": "soy sauce",
                                "portion_type": "gram",
                                "portion_quantity": 8,
                                "gram_weight": 8
                            },
                            {
                                "ingredient_name": "honey",
                                "portion_type": "gram",
                                "portion_quantity": 5,
                                "gram_weight": 5
                            }
                        ]
                    },
                    {
                        "food_name": "cashew dipping sauce",
                        "portion_quantity": 3,
                        "portion_type": "tablespoon",
                        "gram_weight": 45,
                        "ingredients": [
                            {
                                "ingredient_name": "cashew nuts",
                                "portion_type": "gram",
                                "portion_quantity": 30,
                                "gram_weight": 30
                            },
                            {
                                "ingredient_name": "coconut milk",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            },
                            {
                                "ingredient_name": "lime juice",
                                "portion_type": "gram",
                                "portion_quantity": 5,
                                "gram_weight": 5
                            }
                        ]
                    }
                ]
            }
        ],
        "matched_entries": {
            "peanut dipping sauce": {
                "db_matched_item": "Peanut sauce",
                "database": "survey",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 9.6,
                        "per_100_gram": 16.0
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 13.2,
                        "per_100_gram": 22.0
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 154.2,
                        "per_100_gram": 257.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 3.786,
                        "per_100_gram": 6.31
                    }
                },
                "micro_nutrients": {
                    "Alcohol, ethyl": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Water": {
                        "unit": "g",
                        "amount": 30.84,
                        "per_100_gram": 51.4
                    },
                    "Caffeine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Theobromine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 10.26,
                        "per_100_gram": 17.1
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 1.08,
                        "per_100_gram": 1.8
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 13.2,
                        "per_100_gram": 22.0
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 0.546,
                        "per_100_gram": 0.91
                    },
                    "Magnesium, Mg": {
                        "unit": "mg",
                        "amount": 27.0,
                        "per_100_gram": 45.0
                    },
                    "Phosphorus, P": {
                        "unit": "mg",
                        "amount": 64.2,
                        "per_100_gram": 107.0
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 141.0,
                        "per_100_gram": 235.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 804.0,
                        "per_100_gram": 1340.0
                    },
                    "Zinc, Zn": {
                        "unit": "mg",
                        "amount": 0.468,
                        "per_100_gram": 0.78
                    },
                    "Copper, Cu": {
                        "unit": "mg",
                        "amount": 0.072,
                        "per_100_gram": 0.12
                    },
                    "Selenium, Se": {
                        "unit": "µg",
                        "amount": 2.04,
                        "per_100_gram": 3.4
                    },
                    "Retinol": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin A, RAE": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Carotene, beta": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Carotene, alpha": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin E (alpha-tocopherol)": {
                        "unit": "mg",
                        "amount": 1.338,
                        "per_100_gram": 2.23
                    },
                    "Vitamin D (D2 + D3)": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cryptoxanthin, beta": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Lycopene": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Lutein + zeaxanthin": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin C, total ascorbic acid": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Thiamin": {
                        "unit": "mg",
                        "amount": 0.036,
                        "per_100_gram": 0.06
                    },
                    "Riboflavin": {
                        "unit": "mg",
                        "amount": 0.078,
                        "per_100_gram": 0.13
                    },
                    "Niacin": {
                        "unit": "mg",
                        "amount": 1.92,
                        "per_100_gram": 3.2
                    },
                    "Vitamin B-6": {
                        "unit": "mg",
                        "amount": 0.114,
                        "per_100_gram": 0.19
                    },
                    "Folate, total": {
                        "unit": "µg",
                        "amount": 13.2,
                        "per_100_gram": 22.0
                    },
                    "Vitamin B-12": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Choline, total": {
                        "unit": "mg",
                        "amount": 17.34,
                        "per_100_gram": 28.9
                    },
                    "Vitamin K (phylloquinone)": {
                        "unit": "µg",
                        "amount": 0.6,
                        "per_100_gram": 1.0
                    },
                    "Folic acid": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Folate, food": {
                        "unit": "µg",
                        "amount": 13.2,
                        "per_100_gram": 22.0
                    },
                    "Folate, DFE": {
                        "unit": "µg",
                        "amount": 13.2,
                        "per_100_gram": 22.0
                    },
                    "Vitamin E, added": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin B-12, added": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 1.746,
                        "per_100_gram": 2.91
                    },
                    "SFA 4:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 6:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 8:0": {
                        "unit": "g",
                        "amount": 0.006,
                        "per_100_gram": 0.01
                    },
                    "SFA 10:0": {
                        "unit": "g",
                        "amount": 0.012,
                        "per_100_gram": 0.02
                    },
                    "SFA 12:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 14:0": {
                        "unit": "g",
                        "amount": 0.006,
                        "per_100_gram": 0.01
                    },
                    "SFA 16:0": {
                        "unit": "g",
                        "amount": 0.852,
                        "per_100_gram": 1.42
                    },
                    "SFA 18:0": {
                        "unit": "g",
                        "amount": 0.444,
                        "per_100_gram": 0.74
                    },
                    "MUFA 18:1": {
                        "unit": "g",
                        "amount": 4.092,
                        "per_100_gram": 6.82
                    },
                    "PUFA 18:2": {
                        "unit": "g",
                        "amount": 2.85,
                        "per_100_gram": 4.75
                    },
                    "PUFA 18:3": {
                        "unit": "g",
                        "amount": 0.018,
                        "per_100_gram": 0.03
                    },
                    "PUFA 20:4": {
                        "unit": "g",
                        "amount": 0.006,
                        "per_100_gram": 0.01
                    },
                    "PUFA 22:6 n-3 (DHA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 16:1": {
                        "unit": "g",
                        "amount": 0.006,
                        "per_100_gram": 0.01
                    },
                    "PUFA 18:4": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 20:1": {
                        "unit": "g",
                        "amount": 0.084,
                        "per_100_gram": 0.14
                    },
                    "PUFA 20:5 n-3 (EPA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 22:1": {
                        "unit": "g",
                        "amount": 0.006,
                        "per_100_gram": 0.01
                    },
                    "PUFA 22:5 n-3 (DPA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total monounsaturated": {
                        "unit": "g",
                        "amount": 4.194,
                        "per_100_gram": 6.99
                    },
                    "Fatty acids, total polyunsaturated": {
                        "unit": "g",
                        "amount": 2.874,
                        "per_100_gram": 4.79
                    }
                },
                "ingredients": "Sauce, peanut, made from peanut butter, water, soy sauce",
                "nutrition_generation_time": null
            },
            "shrimp spring rolls": {
                "db_matched_item": "SHRIMP SPRING ROLLS",
                "database": "branded",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 7.89,
                        "per_100_gram": 5.26
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 35.55,
                        "per_100_gram": 23.7
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 250.5,
                        "per_100_gram": 167.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 9.21,
                        "per_100_gram": 6.14
                    }
                },
                "micro_nutrients": {
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 5.265,
                        "per_100_gram": 3.51
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 1.35,
                        "per_100_gram": 0.9
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 52.5,
                        "per_100_gram": 35.0
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 1.425,
                        "per_100_gram": 0.95
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 223.5,
                        "per_100_gram": 149.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 697.5,
                        "per_100_gram": 465.0
                    },
                    "Vitamin A, IU": {
                        "unit": "IU",
                        "amount": 658.5,
                        "per_100_gram": 439.0
                    },
                    "Vitamin C, total ascorbic acid": {
                        "unit": "mg",
                        "amount": 15.75,
                        "per_100_gram": 10.5
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 46.5,
                        "per_100_gram": 31.0
                    },
                    "Fatty acids, total trans": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 1.32,
                        "per_100_gram": 0.88
                    }
                },
                "ingredients": "FILLING: CABBAGE, SHRIMP, CELERY, VERMICELLI (PEAS, SULFUR DIOXIDE, CORNSTARCH), ONION, CARROT, SUGAR, SALT, FLAVOR ENHANCER (GLYCINE, DL-ALANINE, DISODIUM SUCCINATE, SALT, SODIUM 5-INOSINATE, SODIUM 5-GUANYLATE). WRAPPER: BLEACHED WHEAT FLOUR, WATER, SALT, DISODIUM PHOSPHATE, SODIUM BICARBONATE, SOYBEAN OIL, FRIED IN SOYBEAN OIL.",
                "nutrition_generation_time": null
            }
        },
        "nutrition_summary": {
            "macro_nutrients": {
                "Fat": {
                    "unit": "g",
                    "amount": 17.49
                },
                "Carbohydrate": {
                    "unit": "g",
                    "amount": 48.75
                },
                "calories": {
                    "unit": "kcal",
                    "amount": 404.7
                },
                "Protein": {
                    "unit": "g",
                    "amount": 12.996
                }
            },
            "micro_nutrients": {
                "Alcohol, ethyl": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Water": {
                    "unit": "g",
                    "amount": 30.84
                },
                "Caffeine": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Theobromine": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Total Sugars": {
                    "unit": "g",
                    "amount": 15.525
                },
                "Fiber, total dietary": {
                    "unit": "g",
                    "amount": 2.43
                },
                "Calcium, Ca": {
                    "unit": "mg",
                    "amount": 65.7
                },
                "Iron, Fe": {
                    "unit": "mg",
                    "amount": 1.971
                },
                "Magnesium, Mg": {
                    "unit": "mg",
                    "amount": 27.0
                },
                "Phosphorus, P": {
                    "unit": "mg",
                    "amount": 64.2
                },
                "Potassium, K": {
                    "unit": "mg",
                    "amount": 364.5
                },
                "Sodium, Na": {
                    "unit": "mg",
                    "amount": 1501.5
                },
                "Zinc, Zn": {
                    "unit": "mg",
                    "amount": 0.468
                },
                "Copper, Cu": {
                    "unit": "mg",
                    "amount": 0.072
                },
                "Selenium, Se": {
                    "unit": "µg",
                    "amount": 2.04
                },
                "Retinol": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Vitamin A, RAE": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Carotene, beta": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Carotene, alpha": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Vitamin E (alpha-tocopherol)": {
                    "unit": "mg",
                    "amount": 1.338
                },
                "Vitamin D (D2 + D3)": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Cryptoxanthin, beta": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Lycopene": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Lutein + zeaxanthin": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Vitamin C, total ascorbic acid": {
                    "unit": "mg",
                    "amount": 15.75
                },
                "Thiamin": {
                    "unit": "mg",
                    "amount": 0.036
                },
                "Riboflavin": {
                    "unit": "mg",
                    "amount": 0.078
                },
                "Niacin": {
                    "unit": "mg",
                    "amount": 1.92
                },
                "Vitamin B-6": {
                    "unit": "mg",
                    "amount": 0.114
                },
                "Folate, total": {
                    "unit": "µg",
                    "amount": 13.2
                },
                "Vitamin B-12": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Choline, total": {
                    "unit": "mg",
                    "amount": 17.34
                },
                "Vitamin K (phylloquinone)": {
                    "unit": "µg",
                    "amount": 0.6
                },
                "Folic acid": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Folate, food": {
                    "unit": "µg",
                    "amount": 13.2
                },
                "Folate, DFE": {
                    "unit": "µg",
                    "amount": 13.2
                },
                "Vitamin E, added": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Vitamin B-12, added": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Cholesterol": {
                    "unit": "mg",
                    "amount": 46.5
                },
                "Fatty acids, total saturated": {
                    "unit": "g",
                    "amount": 3.066
                },
                "SFA 4:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 6:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 8:0": {
                    "unit": "g",
                    "amount": 0.006
                },
                "SFA 10:0": {
                    "unit": "g",
                    "amount": 0.012
                },
                "SFA 12:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 14:0": {
                    "unit": "g",
                    "amount": 0.006
                },
                "SFA 16:0": {
                    "unit": "g",
                    "amount": 0.852
                },
                "SFA 18:0": {
                    "unit": "g",
                    "amount": 0.444
                },
                "MUFA 18:1": {
                    "unit": "g",
                    "amount": 4.092
                },
                "PUFA 18:2": {
                    "unit": "g",
                    "amount": 2.85
                },
                "PUFA 18:3": {
                    "unit": "g",
                    "amount": 0.018
                },
                "PUFA 20:4": {
                    "unit": "g",
                    "amount": 0.006
                },
                "PUFA 22:6 n-3 (DHA)": {
                    "unit": "g",
                    "amount": 0.0
                },
                "MUFA 16:1": {
                    "unit": "g",
                    "amount": 0.006
                },
                "PUFA 18:4": {
                    "unit": "g",
                    "amount": 0.0
                },
                "MUFA 20:1": {
                    "unit": "g",
                    "amount": 0.084
                },
                "PUFA 20:5 n-3 (EPA)": {
                    "unit": "g",
                    "amount": 0.0
                },
                "MUFA 22:1": {
                    "unit": "g",
                    "amount": 0.006
                },
                "PUFA 22:5 n-3 (DPA)": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Fatty acids, total monounsaturated": {
                    "unit": "g",
                    "amount": 4.194
                },
                "Fatty acids, total polyunsaturated": {
                    "unit": "g",
                    "amount": 2.874
                },
                "Vitamin A, IU": {
                    "unit": "IU",
                    "amount": 658.5
                },
                "Fatty acids, total trans": {
                    "unit": "g",
                    "amount": 0.0
                }
            }
        }
    },
    "image_processing_time": 12.17646116999822,
    "search_time": 1.2828004279999732,
    "summary_time": 0.0009202130004268838
},
{
    "summary": {
        "identified_foods": [
            {
                "food_name": "club sandwich",
                "portion_type": "piece",
                "portion_quantity": 1,
                "gram_weight": 250,
                "usda_food_name": "Sandwich, club, commercially prepared",
                "ingredients": [
                    {
                        "ingredient_name": "white bread",
                        "portion_type": "slice",
                        "portion_quantity": 3,
                        "gram_weight": 90,
                        "usda_food_name": "Bread, white, commercially prepared"
                    },
                    {
                        "ingredient_name": "beef steak",
                        "portion_type": "ounce",
                        "portion_quantity": 2,
                        "gram_weight": 56
                    },
                    {
                        "ingredient_name": "tomato",
                        "portion_type": "slice",
                        "portion_quantity": 2,
                        "gram_weight": 40,
                        "usda_food_name": "Tomatoes, raw"
                    },
                    {
                        "ingredient_name": "cucumber",
                        "portion_type": "slice",
                        "portion_quantity": 2,
                        "gram_weight": 30,
                        "usda_food_name": "Cucumber, raw"
                    },
                    {
                        "ingredient_name": "egg salad",
                        "portion_type": "tablespoon",
                        "portion_quantity": 2,
                        "gram_weight": 30
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "BLT sandwich",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 250,
                        "usda_food_name": "BLT sandwich",
                        "ingredients": [
                            {
                                "ingredient_name": "Bread",
                                "portion_type": "slice",
                                "portion_quantity": 3,
                                "gram_weight": 90,
                                "usda_food_name": "Bread, white, toasted"
                            },
                            {
                                "ingredient_name": "Bacon",
                                "portion_type": "slice",
                                "portion_quantity": 3,
                                "gram_weight": 45,
                                "usda_food_name": "Bacon, cooked, pan-fried"
                            },
                            {
                                "ingredient_name": "Lettuce",
                                "portion_type": "leaf",
                                "portion_quantity": 2,
                                "gram_weight": 20,
                                "usda_food_name": "Lettuce, iceberg"
                            },
                            {
                                "ingredient_name": "Tomato",
                                "portion_type": "slice",
                                "portion_quantity": 2,
                                "gram_weight": 40,
                                "usda_food_name": "Tomato, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "Turkey sandwich",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 230,
                        "usda_food_name": "Turkey sandwich",
                        "ingredients": [
                            {
                                "ingredient_name": "Bread",
                                "portion_type": "slice",
                                "portion_quantity": 2,
                                "gram_weight": 60,
                                "usda_food_name": "Bread, white, toasted"
                            },
                            {
                                "ingredient_name": "Turkey",
                                "portion_type": "slice",
                                "portion_quantity": 3,
                                "gram_weight": 90,
                                "usda_food_name": "Turkey, deli, sliced"
                            },
                            {
                                "ingredient_name": "Lettuce",
                                "portion_type": "leaf",
                                "portion_quantity": 1,
                                "gram_weight": 10,
                                "usda_food_name": "Lettuce, iceberg"
                            },
                            {
                                "ingredient_name": "Tomato",
                                "portion_type": "slice",
                                "portion_quantity": 1,
                                "gram_weight": 20,
                                "usda_food_name": "Tomato, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "Roast beef sandwich",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 240,
                        "usda_food_name": "Roast beef sandwich",
                        "ingredients": [
                            {
                                "ingredient_name": "Bread",
                                "portion_type": "slice",
                                "portion_quantity": 2,
                                "gram_weight": 60,
                                "usda_food_name": "Bread, white, toasted"
                            },
                            {
                                "ingredient_name": "Roast beef",
                                "portion_type": "slice",
                                "portion_quantity": 3,
                                "gram_weight": 100,
                                "usda_food_name": "Beef, roast, cooked"
                            },
                            {
                                "ingredient_name": "Pickle",
                                "portion_type": "slice",
                                "portion_quantity": 2,
                                "gram_weight": 30,
                                "usda_food_name": "Pickle, cucumber"
                            },
                            {
                                "ingredient_name": "Lettuce",
                                "portion_type": "leaf",
                                "portion_quantity": 1,
                                "gram_weight": 10,
                                "usda_food_name": "Lettuce, iceberg"
                            }
                        ]
                    },
                    {
                        "food_name": "Chicken club sandwich",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 260,
                        "usda_food_name": "Chicken club sandwich",
                        "ingredients": [
                            {
                                "ingredient_name": "Bread",
                                "portion_type": "slice",
                                "portion_quantity": 3,
                                "gram_weight": 90,
                                "usda_food_name": "Bread, white, toasted"
                            },
                            {
                                "ingredient_name": "Chicken breast",
                                "portion_type": "slice",
                                "portion_quantity": 3,
                                "gram_weight": 100,
                                "usda_food_name": "Chicken, breast, roasted"
                            },
                            {
                                "ingredient_name": "Bacon",
                                "portion_type": "slice",
                                "portion_quantity": 2,
                                "gram_weight": 30,
                                "usda_food_name": "Bacon, cooked, pan-fried"
                            },
                            {
                                "ingredient_name": "Lettuce",
                                "portion_type": "leaf",
                                "portion_quantity": 1,
                                "gram_weight": 10,
                                "usda_food_name": "Lettuce, iceberg"
                            },
                            {
                                "ingredient_name": "Tomato",
                                "portion_type": "slice",
                                "portion_quantity": 1,
                                "gram_weight": 20,
                                "usda_food_name": "Tomato, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "Egg salad sandwich",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 220,
                        "usda_food_name": "Egg salad sandwich",
                        "ingredients": [
                            {
                                "ingredient_name": "Bread",
                                "portion_type": "slice",
                                "portion_quantity": 2,
                                "gram_weight": 60,
                                "usda_food_name": "Bread, white, toasted"
                            },
                            {
                                "ingredient_name": "Egg salad",
                                "portion_type": "serving",
                                "portion_quantity": 1,
                                "gram_weight": 120,
                                "usda_food_name": "Egg salad"
                            },
                            {
                                "ingredient_name": "Lettuce",
                                "portion_type": "leaf",
                                "portion_quantity": 1,
                                "gram_weight": 10,
                                "usda_food_name": "Lettuce, iceberg"
                            }
                        ]
                    }
                ]
            }
        ],
        "matched_entries": {
            "club sandwich": {
                "db_matched_item": "club sandwich",
                "database": "openai",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 20.0,
                        "per_100_gram": 8.0
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 30.0,
                        "per_100_gram": 12.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 25.0,
                        "per_100_gram": 10.0
                    },
                    "Calories": {
                        "unit": "kcal",
                        "amount": 400.0,
                        "per_100_gram": 160.0
                    }
                },
                "micro_nutrients": [
                    {
                        "Water": {
                            "unit": "g",
                            "amount": 150.0,
                            "per_100_gram": 60.0
                        }
                    },
                    {
                        "Alcohol (ethyl)": {
                            "unit": "g",
                            "amount": 0.0,
                            "per_100_gram": 0.0
                        }
                    },
                    {
                        "Sodium": {
                            "unit": "mg",
                            "amount": 800.0,
                            "per_100_gram": 320.0
                        }
                    },
                    {
                        "Vitamin C": {
                            "unit": "mg",
                            "amount": 10.0,
                            "per_100_gram": 4.0
                        }
                    },
                    {
                        "Calcium": {
                            "unit": "mg",
                            "amount": 150.0,
                            "per_100_gram": 60.0
                        }
                    }
                ],
                "ingredients": "white bread, beef steak, tomato, cucumber, egg salad",
                "nutrition_generation_time": 6.45374055100001
            }
        },
        "nutrition_summary": {
            "macro_nutrients": {},
            "micro_nutrients": {}
        }
    },
    "image_processing_time": 63.45320485800039,
    "search_time": 7.219087381999998,
    "summary_time": 0.00024793999909888953
},
{
    "summary": {
        "identified_foods": [
            {
                "food_name": "falafel",
                "portion_type": "piece",
                "portion_quantity": 3,
                "gram_weight": 90,
                "usda_food_name": "Falafel",
                "ingredients": [
                    {
                        "ingredient_name": "chickpea",
                        "portion_type": "piece",
                        "portion_quantity": 3,
                        "gram_weight": 90,
                        "usda_food_name": "Chickpeas, cooked, boiled, drained, without salt"
                    },
                    {
                        "ingredient_name": "sesame seed",
                        "portion_type": "teaspoon",
                        "portion_quantity": 1,
                        "gram_weight": 3
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "vegetable croquette",
                        "portion_quantity": 3,
                        "portion_type": "piece",
                        "gram_weight": 120,
                        "usda_food_name": "Croquettes, vegetable, frozen, unprepared",
                        "ingredients": [
                            {
                                "ingredient_name": "potato",
                                "portion_type": "gram",
                                "portion_quantity": 50,
                                "gram_weight": 50,
                                "usda_food_name": "Potatoes, raw"
                            },
                            {
                                "ingredient_name": "carrot",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20,
                                "usda_food_name": "Carrots, raw"
                            },
                            {
                                "ingredient_name": "peas",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20,
                                "usda_food_name": "Peas, green, raw"
                            },
                            {
                                "ingredient_name": "oil",
                                "portion_type": "gram",
                                "portion_quantity": 30,
                                "gram_weight": 30,
                                "usda_food_name": "Oil, vegetable"
                            }
                        ]
                    },
                    {
                        "food_name": "fried chickpea patty",
                        "portion_quantity": 3,
                        "portion_type": "piece",
                        "gram_weight": 110,
                        "ingredients": [
                            {
                                "ingredient_name": "chickpeas",
                                "portion_type": "gram",
                                "portion_quantity": 70,
                                "gram_weight": 70
                            },
                            {
                                "ingredient_name": "onion",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            },
                            {
                                "ingredient_name": "oil",
                                "portion_type": "gram",
                                "portion_quantity": 30,
                                "gram_weight": 30
                            }
                        ]
                    },
                    {
                        "food_name": "black bean fritter",
                        "portion_quantity": 3,
                        "portion_type": "piece",
                        "gram_weight": 115,
                        "ingredients": [
                            {
                                "ingredient_name": "black beans",
                                "portion_type": "gram",
                                "portion_quantity": 70,
                                "gram_weight": 70
                            },
                            {
                                "ingredient_name": "onion",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15
                            },
                            {
                                "ingredient_name": "oil",
                                "portion_type": "gram",
                                "portion_quantity": 30,
                                "gram_weight": 30
                            }
                        ]
                    },
                    {
                        "food_name": "lentil patty",
                        "portion_quantity": 3,
                        "portion_type": "piece",
                        "gram_weight": 110,
                        "ingredients": [
                            {
                                "ingredient_name": "lentils",
                                "portion_type": "gram",
                                "portion_quantity": 70,
                                "gram_weight": 70
                            },
                            {
                                "ingredient_name": "onion",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15
                            },
                            {
                                "ingredient_name": "oil",
                                "portion_type": "gram",
                                "portion_quantity": 25,
                                "gram_weight": 25
                            }
                        ]
                    },
                    {
                        "food_name": "vegetable pakora",
                        "portion_quantity": 3,
                        "portion_type": "piece",
                        "gram_weight": 120,
                        "usda_food_name": "Pakora",
                        "ingredients": [
                            {
                                "ingredient_name": "chickpea flour",
                                "portion_type": "gram",
                                "portion_quantity": 50,
                                "gram_weight": 50
                            },
                            {
                                "ingredient_name": "vegetables",
                                "portion_type": "gram",
                                "portion_quantity": 40,
                                "gram_weight": 40
                            },
                            {
                                "ingredient_name": "oil",
                                "portion_type": "gram",
                                "portion_quantity": 30,
                                "gram_weight": 30
                            }
                        ]
                    }
                ]
            },
            {
                "food_name": "pickled cucumber",
                "portion_type": "piece",
                "portion_quantity": 2,
                "gram_weight": 60,
                "usda_food_name": "Pickles, cucumber, dill, sour",
                "ingredients": [
                    {
                        "ingredient_name": "cucumber",
                        "portion_type": "piece",
                        "portion_quantity": 2,
                        "gram_weight": 60,
                        "usda_food_name": "Cucumbers, pickled"
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "pickled green beans",
                        "portion_quantity": 2,
                        "portion_type": "piece",
                        "gram_weight": 60,
                        "usda_food_name": "Pickled green beans",
                        "ingredients": [
                            {
                                "ingredient_name": "Green beans",
                                "portion_type": "gram",
                                "portion_quantity": 50,
                                "gram_weight": 50,
                                "usda_food_name": "Green beans, raw"
                            },
                            {
                                "ingredient_name": "Pickling brine",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            }
                        ]
                    },
                    {
                        "food_name": "pickled okra",
                        "portion_quantity": 2,
                        "portion_type": "piece",
                        "gram_weight": 60,
                        "usda_food_name": "Pickled okra",
                        "ingredients": [
                            {
                                "ingredient_name": "Okra",
                                "portion_type": "gram",
                                "portion_quantity": 50,
                                "gram_weight": 50,
                                "usda_food_name": "Okra, raw"
                            },
                            {
                                "ingredient_name": "Pickling brine",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            }
                        ]
                    },
                    {
                        "food_name": "pickled jalapeño slices",
                        "portion_quantity": 10,
                        "portion_type": "piece",
                        "gram_weight": 50,
                        "usda_food_name": "Pickled jalapeno peppers",
                        "ingredients": [
                            {
                                "ingredient_name": "Jalapeño peppers",
                                "portion_type": "gram",
                                "portion_quantity": 40,
                                "gram_weight": 40,
                                "usda_food_name": "Jalapeno peppers, raw"
                            },
                            {
                                "ingredient_name": "Pickling brine",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            }
                        ]
                    },
                    {
                        "food_name": "pickled asparagus spears",
                        "portion_quantity": 3,
                        "portion_type": "piece",
                        "gram_weight": 60,
                        "usda_food_name": "Pickled asparagus",
                        "ingredients": [
                            {
                                "ingredient_name": "Asparagus",
                                "portion_type": "gram",
                                "portion_quantity": 50,
                                "gram_weight": 50,
                                "usda_food_name": "Asparagus, raw"
                            },
                            {
                                "ingredient_name": "Pickling brine",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            }
                        ]
                    },
                    {
                        "food_name": "pickled baby carrots",
                        "portion_quantity": 5,
                        "portion_type": "piece",
                        "gram_weight": 60,
                        "usda_food_name": "Pickled carrots",
                        "ingredients": [
                            {
                                "ingredient_name": "Baby carrots",
                                "portion_type": "gram",
                                "portion_quantity": 50,
                                "gram_weight": 50,
                                "usda_food_name": "Carrots, raw"
                            },
                            {
                                "ingredient_name": "Pickling brine",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            }
                        ]
                    }
                ]
            },
            {
                "food_name": "pickled pepper",
                "portion_type": "piece",
                "portion_quantity": 2,
                "gram_weight": 40,
                "ingredients": [
                    {
                        "ingredient_name": "pepper",
                        "portion_type": "piece",
                        "portion_quantity": 2,
                        "gram_weight": 30
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "pickled jalapeño",
                        "portion_quantity": 2,
                        "portion_type": "piece",
                        "gram_weight": 40,
                        "usda_food_name": "Pickled Jalapeno Peppers",
                        "ingredients": [
                            {
                                "ingredient_name": "jalapeño pepper",
                                "portion_type": "piece",
                                "portion_quantity": 2,
                                "gram_weight": 30,
                                "usda_food_name": "Jalapeno pepper"
                            },
                            {
                                "ingredient_name": "vinegar",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            },
                            {
                                "ingredient_name": "salt",
                                "portion_type": "gram",
                                "portion_quantity": 1,
                                "gram_weight": 1
                            }
                        ]
                    },
                    {
                        "food_name": "pickled banana pepper",
                        "portion_quantity": 2,
                        "portion_type": "piece",
                        "gram_weight": 50,
                        "usda_food_name": "Pickled Banana Peppers",
                        "ingredients": [
                            {
                                "ingredient_name": "banana pepper",
                                "portion_type": "piece",
                                "portion_quantity": 2,
                                "gram_weight": 40,
                                "usda_food_name": "Banana pepper"
                            },
                            {
                                "ingredient_name": "vinegar",
                                "portion_type": "gram",
                                "portion_quantity": 8,
                                "gram_weight": 8
                            },
                            {
                                "ingredient_name": "salt",
                                "portion_type": "gram",
                                "portion_quantity": 2,
                                "gram_weight": 2
                            }
                        ]
                    },
                    {
                        "food_name": "pickled pepperoncini",
                        "portion_quantity": 2,
                        "portion_type": "piece",
                        "gram_weight": 45,
                        "usda_food_name": "Pickled Pepperoncini",
                        "ingredients": [
                            {
                                "ingredient_name": "pepperoncini pepper",
                                "portion_type": "piece",
                                "portion_quantity": 2,
                                "gram_weight": 35,
                                "usda_food_name": "Pepperoncini pepper"
                            },
                            {
                                "ingredient_name": "vinegar",
                                "portion_type": "gram",
                                "portion_quantity": 7,
                                "gram_weight": 7
                            },
                            {
                                "ingredient_name": "salt",
                                "portion_type": "gram",
                                "portion_quantity": 3,
                                "gram_weight": 3
                            }
                        ]
                    },
                    {
                        "food_name": "pickled cherry pepper",
                        "portion_quantity": 3,
                        "portion_type": "piece",
                        "gram_weight": 60,
                        "usda_food_name": "Pickled Cherry Peppers",
                        "ingredients": [
                            {
                                "ingredient_name": "cherry pepper",
                                "portion_type": "piece",
                                "portion_quantity": 3,
                                "gram_weight": 50,
                                "usda_food_name": "Cherry pepper"
                            },
                            {
                                "ingredient_name": "vinegar",
                                "portion_type": "gram",
                                "portion_quantity": 8,
                                "gram_weight": 8
                            },
                            {
                                "ingredient_name": "salt",
                                "portion_type": "gram",
                                "portion_quantity": 2,
                                "gram_weight": 2
                            }
                        ]
                    },
                    {
                        "food_name": "pickled serrano pepper",
                        "portion_quantity": 2,
                        "portion_type": "piece",
                        "gram_weight": 40,
                        "usda_food_name": "Pickled Serrano Peppers",
                        "ingredients": [
                            {
                                "ingredient_name": "serrano pepper",
                                "portion_type": "piece",
                                "portion_quantity": 2,
                                "gram_weight": 30,
                                "usda_food_name": "Serrano pepper"
                            },
                            {
                                "ingredient_name": "vinegar",
                                "portion_type": "gram",
                                "portion_quantity": 8,
                                "gram_weight": 8
                            },
                            {
                                "ingredient_name": "salt",
                                "portion_type": "gram",
                                "portion_quantity": 2,
                                "gram_weight": 2
                            }
                        ]
                    }
                ]
            },
            {
                "food_name": "tomato slice",
                "portion_type": "slice",
                "portion_quantity": 1,
                "gram_weight": 20,
                "usda_food_name": "Tomatoes, red, ripe, raw, year round average",
                "ingredients": [],
                "alternatives": [
                    {
                        "food_name": "red bell pepper slice",
                        "portion_quantity": 1,
                        "portion_type": "slice",
                        "gram_weight": 20,
                        "usda_food_name": "Peppers, sweet, red, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "red bell pepper",
                                "portion_type": "slice",
                                "portion_quantity": 1,
                                "gram_weight": 20,
                                "usda_food_name": "Peppers, sweet, red, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "cucumber slice",
                        "portion_quantity": 1,
                        "portion_type": "slice",
                        "gram_weight": 15,
                        "usda_food_name": "Cucumber, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "cucumber",
                                "portion_type": "slice",
                                "portion_quantity": 1,
                                "gram_weight": 15,
                                "usda_food_name": "Cucumber, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "beet slice",
                        "portion_quantity": 1,
                        "portion_type": "slice",
                        "gram_weight": 18,
                        "usda_food_name": "Beets, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "beet",
                                "portion_type": "slice",
                                "portion_quantity": 1,
                                "gram_weight": 18,
                                "usda_food_name": "Beets, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "radish slice",
                        "portion_quantity": 1,
                        "portion_type": "slice",
                        "gram_weight": 10,
                        "usda_food_name": "Radishes, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "radish",
                                "portion_type": "slice",
                                "portion_quantity": 1,
                                "gram_weight": 10,
                                "usda_food_name": "Radishes, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "carrot slice",
                        "portion_quantity": 1,
                        "portion_type": "slice",
                        "gram_weight": 12,
                        "usda_food_name": "Carrots, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "carrot",
                                "portion_type": "slice",
                                "portion_quantity": 1,
                                "gram_weight": 12,
                                "usda_food_name": "Carrots, raw"
                            }
                        ]
                    }
                ]
            },
            {
                "food_name": "lettuce",
                "portion_type": "cup",
                "portion_quantity": 0.25,
                "gram_weight": 18,
                "usda_food_name": "Lettuce, iceberg, raw",
                "ingredients": [],
                "alternatives": [
                    {
                        "food_name": "iceberg lettuce",
                        "portion_quantity": 1,
                        "portion_type": "cup",
                        "gram_weight": 72,
                        "usda_food_name": "Lettuce, iceberg, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "iceberg lettuce",
                                "portion_type": "cup",
                                "portion_quantity": 1,
                                "gram_weight": 72,
                                "usda_food_name": "Lettuce, iceberg, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "romaine lettuce",
                        "portion_quantity": 1,
                        "portion_type": "cup",
                        "gram_weight": 47,
                        "usda_food_name": "Lettuce, romaine, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "romaine lettuce",
                                "portion_type": "cup",
                                "portion_quantity": 1,
                                "gram_weight": 47,
                                "usda_food_name": "Lettuce, romaine, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "butter lettuce",
                        "portion_quantity": 1,
                        "portion_type": "cup",
                        "gram_weight": 55,
                        "usda_food_name": "Lettuce, butterhead, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "butter lettuce",
                                "portion_type": "cup",
                                "portion_quantity": 1,
                                "gram_weight": 55,
                                "usda_food_name": "Lettuce, butterhead, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "green leaf lettuce",
                        "portion_quantity": 1,
                        "portion_type": "cup",
                        "gram_weight": 36,
                        "usda_food_name": "Lettuce, green leaf, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "green leaf lettuce",
                                "portion_type": "cup",
                                "portion_quantity": 1,
                                "gram_weight": 36,
                                "usda_food_name": "Lettuce, green leaf, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "red leaf lettuce",
                        "portion_quantity": 1,
                        "portion_type": "cup",
                        "gram_weight": 36,
                        "usda_food_name": "Lettuce, red leaf, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "red leaf lettuce",
                                "portion_type": "cup",
                                "portion_quantity": 1,
                                "gram_weight": 36,
                                "usda_food_name": "Lettuce, red leaf, raw"
                            }
                        ]
                    }
                ]
            },
            {
                "food_name": "white sauce",
                "portion_type": "cup",
                "portion_quantity": 0.25,
                "gram_weight": 60,
                "usda_food_name": "Sauce, white",
                "ingredients": [
                    {
                        "ingredient_name": "yogurt",
                        "portion_type": "tablespoon",
                        "portion_quantity": 2,
                        "gram_weight": 30
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "ranch dressing",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 30,
                        "usda_food_name": "Salad dressing, ranch, bottled",
                        "ingredients": [
                            {
                                "ingredient_name": "buttermilk",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 15
                            },
                            {
                                "ingredient_name": "mayonnaise",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 15
                            }
                        ]
                    },
                    {
                        "food_name": "tahini sauce",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 30,
                        "usda_food_name": "Tahini",
                        "ingredients": [
                            {
                                "ingredient_name": "sesame seeds",
                                "portion_type": "tablespoon",
                                "portion_quantity": 2,
                                "gram_weight": 30
                            }
                        ]
                    },
                    {
                        "food_name": "tzatziki sauce",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 30,
                        "usda_food_name": "Tzatziki sauce",
                        "ingredients": [
                            {
                                "ingredient_name": "yogurt",
                                "portion_type": "tablespoon",
                                "portion_quantity": 2,
                                "gram_weight": 30
                            },
                            {
                                "ingredient_name": "cucumber",
                                "portion_type": "tablespoon",
                                "portion_quantity": 0.5,
                                "gram_weight": 7
                            },
                            {
                                "ingredient_name": "garlic",
                                "portion_type": "teaspoon",
                                "portion_quantity": 0.25,
                                "gram_weight": 1
                            }
                        ]
                    },
                    {
                        "food_name": "creamy garlic sauce",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 30,
                        "ingredients": [
                            {
                                "ingredient_name": "mayonnaise",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 15
                            },
                            {
                                "ingredient_name": "garlic",
                                "portion_type": "teaspoon",
                                "portion_quantity": 0.5,
                                "gram_weight": 2
                            },
                            {
                                "ingredient_name": "sour cream",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 15
                            }
                        ]
                    },
                    {
                        "food_name": "caesar dressing",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 30,
                        "usda_food_name": "Salad dressing, caesar, bottled",
                        "ingredients": [
                            {
                                "ingredient_name": "parmesan cheese",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 5
                            },
                            {
                                "ingredient_name": "mayonnaise",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 15
                            }
                        ]
                    }
                ]
            }
        ],
        "matched_entries": {
            "falafel": {
                "db_matched_item": "FALAFEL",
                "database": "branded",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 7.389,
                        "per_100_gram": 8.21
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 11.25,
                        "per_100_gram": 12.5
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 116.1,
                        "per_100_gram": 129.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 3.213,
                        "per_100_gram": 3.57
                    }
                },
                "micro_nutrients": {
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 63.9,
                        "per_100_gram": 71.0
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 2.313,
                        "per_100_gram": 2.57
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 170.1,
                        "per_100_gram": 189.0
                    },
                    "Vitamin A, IU": {
                        "unit": "IU",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin C, total ascorbic acid": {
                        "unit": "mg",
                        "amount": 3.87,
                        "per_100_gram": 4.3
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total trans": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 3.213,
                        "per_100_gram": 3.57
                    }
                },
                "ingredients": "CHICKEAS, FAVA BEANS, GARLIC, ONION, CILANTRO, SEASALT, FALAFEL SPICES, CORN AND/OR CANOLA OIL, TAHINI SAUCE: SESAME TAHINI, WATER, GARLIC, CITRIC ACID, LEMON JUICE, SEA SALT, SPICES.",
                "nutrition_generation_time": null
            },
            "pickled pepper": {
                "db_matched_item": "Peppers, sweet, pickled",
                "database": "survey",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 0.048,
                        "per_100_gram": 0.12
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 3.84,
                        "per_100_gram": 9.6
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 17.2,
                        "per_100_gram": 43.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 0.268,
                        "per_100_gram": 0.67
                    }
                },
                "micro_nutrients": {
                    "Alcohol, ethyl": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Water": {
                        "unit": "g",
                        "amount": 34.64,
                        "per_100_gram": 86.6
                    },
                    "Caffeine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Theobromine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 3.044,
                        "per_100_gram": 7.61
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 0.36,
                        "per_100_gram": 0.9
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 2.8,
                        "per_100_gram": 7.0
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 0.092,
                        "per_100_gram": 0.23
                    },
                    "Magnesium, Mg": {
                        "unit": "mg",
                        "amount": 3.2,
                        "per_100_gram": 8.0
                    },
                    "Phosphorus, P": {
                        "unit": "mg",
                        "amount": 7.2,
                        "per_100_gram": 18.0
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 62.4,
                        "per_100_gram": 156.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 377.6,
                        "per_100_gram": 944.0
                    },
                    "Zinc, Zn": {
                        "unit": "mg",
                        "amount": 0.056,
                        "per_100_gram": 0.14
                    },
                    "Copper, Cu": {
                        "unit": "mg",
                        "amount": 0.016,
                        "per_100_gram": 0.04
                    },
                    "Selenium, Se": {
                        "unit": "µg",
                        "amount": 0.04,
                        "per_100_gram": 0.1
                    },
                    "Retinol": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin A, RAE": {
                        "unit": "µg",
                        "amount": 27.6,
                        "per_100_gram": 69.0
                    },
                    "Carotene, beta": {
                        "unit": "µg",
                        "amount": 288.8,
                        "per_100_gram": 722.0
                    },
                    "Carotene, alpha": {
                        "unit": "µg",
                        "amount": 6.4,
                        "per_100_gram": 16.0
                    },
                    "Vitamin E (alpha-tocopherol)": {
                        "unit": "mg",
                        "amount": 0.324,
                        "per_100_gram": 0.81
                    },
                    "Vitamin D (D2 + D3)": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cryptoxanthin, beta": {
                        "unit": "µg",
                        "amount": 78.4,
                        "per_100_gram": 196.0
                    },
                    "Lycopene": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Lutein + zeaxanthin": {
                        "unit": "µg",
                        "amount": 61.6,
                        "per_100_gram": 154.0
                    },
                    "Vitamin C, total ascorbic acid": {
                        "unit": "mg",
                        "amount": 34.0,
                        "per_100_gram": 85.0
                    },
                    "Thiamin": {
                        "unit": "mg",
                        "amount": 0.016,
                        "per_100_gram": 0.04
                    },
                    "Riboflavin": {
                        "unit": "mg",
                        "amount": 0.036,
                        "per_100_gram": 0.09
                    },
                    "Niacin": {
                        "unit": "mg",
                        "amount": 0.26,
                        "per_100_gram": 0.65
                    },
                    "Vitamin B-6": {
                        "unit": "mg",
                        "amount": 0.084,
                        "per_100_gram": 0.21
                    },
                    "Folate, total": {
                        "unit": "µg",
                        "amount": 9.6,
                        "per_100_gram": 24.0
                    },
                    "Vitamin B-12": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Choline, total": {
                        "unit": "mg",
                        "amount": 1.84,
                        "per_100_gram": 4.6
                    },
                    "Vitamin K (phylloquinone)": {
                        "unit": "µg",
                        "amount": 2.04,
                        "per_100_gram": 5.1
                    },
                    "Folic acid": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Folate, food": {
                        "unit": "µg",
                        "amount": 9.6,
                        "per_100_gram": 24.0
                    },
                    "Folate, DFE": {
                        "unit": "µg",
                        "amount": 9.6,
                        "per_100_gram": 24.0
                    },
                    "Vitamin E, added": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin B-12, added": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 0.02,
                        "per_100_gram": 0.05
                    },
                    "SFA 4:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 6:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 8:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 10:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 12:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 14:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 16:0": {
                        "unit": "g",
                        "amount": 0.016,
                        "per_100_gram": 0.04
                    },
                    "SFA 18:0": {
                        "unit": "g",
                        "amount": 0.004,
                        "per_100_gram": 0.01
                    },
                    "MUFA 18:1": {
                        "unit": "g",
                        "amount": 0.004,
                        "per_100_gram": 0.01
                    },
                    "PUFA 18:2": {
                        "unit": "g",
                        "amount": 0.024,
                        "per_100_gram": 0.06
                    },
                    "PUFA 18:3": {
                        "unit": "g",
                        "amount": 0.012,
                        "per_100_gram": 0.03
                    },
                    "PUFA 20:4": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 22:6 n-3 (DHA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 16:1": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 18:4": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 20:1": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 20:5 n-3 (EPA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 22:1": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 22:5 n-3 (DPA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total monounsaturated": {
                        "unit": "g",
                        "amount": 0.004,
                        "per_100_gram": 0.01
                    },
                    "Fatty acids, total polyunsaturated": {
                        "unit": "g",
                        "amount": 0.036,
                        "per_100_gram": 0.09
                    }
                },
                "ingredients": "Salt, table, Peppers, raw, NFS, Beverages, water, tap, municipal, Sugars, granulated, Vinegar, distilled",
                "nutrition_generation_time": null
            },
            "lettuce": {
                "db_matched_item": "Lettuce, iceberg, raw",
                "database": "foundation",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 0.0126,
                        "per_100_gram": 0.07
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 0.6066,
                        "per_100_gram": 3.37
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 0.1332,
                        "per_100_gram": 0.74
                    }
                },
                "micro_nutrients": {
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 0.0054,
                        "per_100_gram": 0.03
                    },
                    "Magnesium, Mg": {
                        "unit": "mg",
                        "amount": 1.1358,
                        "per_100_gram": 6.31
                    },
                    "Phosphorus, P": {
                        "unit": "mg",
                        "amount": 3.456,
                        "per_100_gram": 19.2
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 25.02,
                        "per_100_gram": 139.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 2.898,
                        "per_100_gram": 16.1
                    },
                    "Zinc, Zn": {
                        "unit": "mg",
                        "amount": 0.0306,
                        "per_100_gram": 0.17
                    },
                    "Nitrogen": {
                        "unit": "g",
                        "amount": 0.0216,
                        "per_100_gram": 0.12
                    },
                    "Copper, Cu": {
                        "unit": "mg",
                        "amount": 0.0054,
                        "per_100_gram": 0.03
                    },
                    "Thiamin": {
                        "unit": "mg",
                        "amount": 0.0108,
                        "per_100_gram": 0.06
                    },
                    "Manganese, Mn": {
                        "unit": "mg",
                        "amount": 0.0144,
                        "per_100_gram": 0.08
                    },
                    "Ash": {
                        "unit": "g",
                        "amount": 0.0576,
                        "per_100_gram": 0.32
                    },
                    "Niacin": {
                        "unit": "mg",
                        "amount": 0.0396,
                        "per_100_gram": 0.22
                    },
                    "Vitamin B-6": {
                        "unit": "mg",
                        "amount": 0.0072,
                        "per_100_gram": 0.04
                    },
                    "Water": {
                        "unit": "g",
                        "amount": 17.19,
                        "per_100_gram": 95.5
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 2.556,
                        "per_100_gram": 14.2
                    },
                    "Energy (Atwater General Factors)": {
                        "unit": "kcal",
                        "amount": 3.078,
                        "per_100_gram": 17.1
                    },
                    "Energy (Atwater Specific Factors)": {
                        "unit": "kcal",
                        "amount": 2.61,
                        "per_100_gram": 14.5
                    },
                    "Vitamin K (Menaquinone-4)": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin K (Dihydrophylloquinone)": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin K (phylloquinone)": {
                        "unit": "µg",
                        "amount": 3.69,
                        "per_100_gram": 20.5
                    }
                },
                "ingredients": "",
                "nutrition_generation_time": null
            },
            "pickled cucumber": {
                "db_matched_item": "Pickles, cucumber, dill or kosher dill",
                "database": "foundation",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 0.258,
                        "per_100_gram": 0.43
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 1.194,
                        "per_100_gram": 1.99
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 7.2,
                        "per_100_gram": 12.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 0.288,
                        "per_100_gram": 0.48
                    }
                },
                "micro_nutrients": {
                    "Lactose": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Galactose": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Sucrose": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Maltose": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin E (alpha-tocopherol)": {
                        "unit": "mg",
                        "amount": 0.072,
                        "per_100_gram": 0.12
                    },
                    "Lutein + zeaxanthin": {
                        "unit": "µg",
                        "amount": 119.4,
                        "per_100_gram": 199.0
                    },
                    "Folate, total": {
                        "unit": "µg",
                        "amount": 4.8,
                        "per_100_gram": 8.0
                    },
                    "Cryptoxanthin, beta": {
                        "unit": "µg",
                        "amount": 0.6,
                        "per_100_gram": 1.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 484.8,
                        "per_100_gram": 808.0
                    },
                    "Vitamin A, RAE": {
                        "unit": "µg",
                        "amount": 2.4,
                        "per_100_gram": 4.0
                    },
                    "Carotene, beta": {
                        "unit": "µg",
                        "amount": 27.0,
                        "per_100_gram": 45.0
                    },
                    "Carotene, alpha": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Water": {
                        "unit": "g",
                        "amount": 56.82,
                        "per_100_gram": 94.7
                    },
                    "Glucose": {
                        "unit": "g",
                        "amount": 0.378,
                        "per_100_gram": 0.63
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 32.4,
                        "per_100_gram": 54.0
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 67.2,
                        "per_100_gram": 112.0
                    },
                    "Zinc, Zn": {
                        "unit": "mg",
                        "amount": 0.066,
                        "per_100_gram": 0.11
                    },
                    "Niacin": {
                        "unit": "mg",
                        "amount": 0.066,
                        "per_100_gram": 0.11
                    },
                    "Pantothenic acid": {
                        "unit": "mg",
                        "amount": 0.12,
                        "per_100_gram": 0.2
                    },
                    "Vitamin B-6": {
                        "unit": "mg",
                        "amount": 0.018,
                        "per_100_gram": 0.03
                    },
                    "Ash": {
                        "unit": "g",
                        "amount": 1.464,
                        "per_100_gram": 2.44
                    },
                    "Fructose": {
                        "unit": "g",
                        "amount": 0.39,
                        "per_100_gram": 0.65
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 0.6,
                        "per_100_gram": 1.0
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 0.138,
                        "per_100_gram": 0.23
                    },
                    "Magnesium, Mg": {
                        "unit": "mg",
                        "amount": 4.26,
                        "per_100_gram": 7.1
                    },
                    "Phosphorus, P": {
                        "unit": "mg",
                        "amount": 9.6,
                        "per_100_gram": 16.0
                    },
                    "Vitamin C, total ascorbic acid": {
                        "unit": "mg",
                        "amount": 1.26,
                        "per_100_gram": 2.1
                    },
                    "Copper, Cu": {
                        "unit": "mg",
                        "amount": 0.018,
                        "per_100_gram": 0.03
                    },
                    "Manganese, Mn": {
                        "unit": "mg",
                        "amount": 0.036,
                        "per_100_gram": 0.06
                    },
                    "Vitamin K (phylloquinone)": {
                        "unit": "µg",
                        "amount": 10.08,
                        "per_100_gram": 16.8
                    },
                    "Thiamin": {
                        "unit": "mg",
                        "amount": 0.03,
                        "per_100_gram": 0.05
                    },
                    "Riboflavin": {
                        "unit": "mg",
                        "amount": 0.036,
                        "per_100_gram": 0.06
                    },
                    "Vitamin K (Menaquinone-4)": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Lycopene": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin K (Dihydrophylloquinone)": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Nitrogen": {
                        "unit": "g",
                        "amount": 0.048,
                        "per_100_gram": 0.08
                    },
                    "Tocopherol, delta": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Tocotrienol, delta": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Tocotrienol, gamma": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Tocotrienol, beta": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Tocopherol, beta": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Tocotrienol, alpha": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Tocopherol, gamma": {
                        "unit": "mg",
                        "amount": 0.024,
                        "per_100_gram": 0.04
                    },
                    "Sugars, Total": {
                        "unit": "g",
                        "amount": 0.768,
                        "per_100_gram": 1.28
                    }
                },
                "ingredients": "",
                "nutrition_generation_time": null
            },
            "white sauce": {
                "db_matched_item": "WHITE SAUCE, WHITE",
                "database": "branded",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 4.686,
                        "per_100_gram": 7.81
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 5.628,
                        "per_100_gram": 9.38
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 75.0,
                        "per_100_gram": 125.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 1.872,
                        "per_100_gram": 3.12
                    }
                },
                "micro_nutrients": {
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 3.75,
                        "per_100_gram": 6.25
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 37.2,
                        "per_100_gram": 62.0
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 337.2,
                        "per_100_gram": 562.0
                    },
                    "Vitamin A, IU": {
                        "unit": "IU",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin C, total ascorbic acid": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total trans": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 1.872,
                        "per_100_gram": 3.12
                    },
                    "Fatty acids, total monounsaturated": {
                        "unit": "g",
                        "amount": 0.936,
                        "per_100_gram": 1.56
                    },
                    "Fatty acids, total polyunsaturated": {
                        "unit": "g",
                        "amount": 1.872,
                        "per_100_gram": 3.12
                    }
                },
                "ingredients": "INGREDIENTS: SKIM MILK, SOYBEAN OIL, MODIFIED CORNSTARCH, 2% OR LESS OF MARGARINE (SOYBEAN OIL, WATER, VEGETABLE MONO & DIGLYCERIDES, SALT, NATURAL FLAVOR, VITAMIN A PALMITATE ADDED, VITAMIN D3), RENDERED BEEF FAT, SALT, WHEY, SPICES, SODIUM CASEINATE, DATEM, MONO- & DIGLYCERIDES (MONO- & DIGLYCERIDES, CITRIC ACID), SODIUM PHOSPHATE, DEHYDRATED ONIONS, BLEACHED WHEAT FLOUR, CELLULOSE GEL, SEASONING (HYDROLYZED WHEAT GLUTEN, YEAST EXTRACT, LACTIC ACID), SEASONING (MALTODEXTRIN, SALT, FLAVORING, CHICKEN FAT, SODIUM LACTATE, DRIED CHICKEN BROTH, AUTOLYZED YEAST EXTRACT, GUM ACACIA, SESAME OIL, LESS THAN 2% CITRIC ACID, LACTIC ACID, CANOLA LECITHIN, POTASSIUM PHOSPHATE, POTATO MALTODEXTRIN, SODIUM CITRATE, SODIUM PHOSPHATES), DISODIUM INOSINATE AND DISODIUM GUANYLATE.",
                "nutrition_generation_time": null
            },
            "tomato slice": {
                "db_matched_item": "tomato slice",
                "database": "openai",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 0.04,
                        "per_100_gram": 0.2
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 0.86,
                        "per_100_gram": 4.3
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 0.16,
                        "per_100_gram": 0.8
                    },
                    "Calories": {
                        "unit": "kcal",
                        "amount": 3.6,
                        "per_100_gram": 18
                    }
                },
                "micro_nutrients": [
                    {
                        "Water": {
                            "unit": "g",
                            "amount": 18.26,
                            "per_100_gram": 91.3
                        }
                    },
                    {
                        "Fiber": {
                            "unit": "g",
                            "amount": 0.2,
                            "per_100_gram": 1
                        }
                    },
                    {
                        "Sugars": {
                            "unit": "g",
                            "amount": 0.57,
                            "per_100_gram": 2.85
                        }
                    },
                    {
                        "Calcium": {
                            "unit": "mg",
                            "amount": 2,
                            "per_100_gram": 10
                        }
                    },
                    {
                        "Iron": {
                            "unit": "mg",
                            "amount": 0.08,
                            "per_100_gram": 0.4
                        }
                    },
                    {
                        "Magnesium": {
                            "unit": "mg",
                            "amount": 4,
                            "per_100_gram": 20
                        }
                    },
                    {
                        "Phosphorus": {
                            "unit": "mg",
                            "amount": 6,
                            "per_100_gram": 30
                        }
                    },
                    {
                        "Potassium": {
                            "unit": "mg",
                            "amount": 58,
                            "per_100_gram": 290
                        }
                    },
                    {
                        "Sodium": {
                            "unit": "mg",
                            "amount": 1,
                            "per_100_gram": 5
                        }
                    },
                    {
                        "Zinc": {
                            "unit": "mg",
                            "amount": 0.04,
                            "per_100_gram": 0.2
                        }
                    },
                    {
                        "Vitamin C": {
                            "unit": "mg",
                            "amount": 3.2,
                            "per_100_gram": 16
                        }
                    },
                    {
                        "Thiamin": {
                            "unit": "mg",
                            "amount": 0.01,
                            "per_100_gram": 0.05
                        }
                    },
                    {
                        "Riboflavin": {
                            "unit": "mg",
                            "amount": 0.01,
                            "per_100_gram": 0.05
                        }
                    },
                    {
                        "Niacin": {
                            "unit": "mg",
                            "amount": 0.2,
                            "per_100_gram": 1
                        }
                    },
                    {
                        "Vitamin B-6": {
                            "unit": "mg",
                            "amount": 0.04,
                            "per_100_gram": 0.2
                        }
                    },
                    {
                        "Folate, DFE": {
                            "unit": "µg",
                            "amount": 4,
                            "per_100_gram": 20
                        }
                    },
                    {
                        "Vitamin A, RAE": {
                            "unit": "µg",
                            "amount": 17,
                            "per_100_gram": 85
                        }
                    },
                    {
                        "Vitamin E (alpha-tocopherol)": {
                            "unit": "mg",
                            "amount": 0.2,
                            "per_100_gram": 1
                        }
                    },
                    {
                        "Vitamin K (phylloquinone)": {
                            "unit": "µg",
                            "amount": 2.2,
                            "per_100_gram": 11
                        }
                    },
                    {
                        "Lycopene": {
                            "unit": "µg",
                            "amount": 515,
                            "per_100_gram": 2575
                        }
                    }
                ],
                "ingredients": "",
                "nutrition_generation_time": 5.964720554999076
            }
        },
        "nutrition_summary": {
            "macro_nutrients": {
                "Fat": {
                    "unit": "g",
                    "amount": 12.3936
                },
                "Carbohydrate": {
                    "unit": "g",
                    "amount": 22.5186
                },
                "calories": {
                    "unit": "kcal",
                    "amount": 215.5
                },
                "Protein": {
                    "unit": "g",
                    "amount": 5.7742
                }
            },
            "micro_nutrients": {
                "Total Sugars": {
                    "unit": "g",
                    "amount": 6.794
                },
                "Fiber, total dietary": {
                    "unit": "g",
                    "amount": 0.96
                },
                "Calcium, Ca": {
                    "unit": "mg",
                    "amount": 138.856
                },
                "Iron, Fe": {
                    "unit": "mg",
                    "amount": 2.5484
                },
                "Sodium, Na": {
                    "unit": "mg",
                    "amount": 1372.598
                },
                "Vitamin A, IU": {
                    "unit": "IU",
                    "amount": 0.0
                },
                "Vitamin C, total ascorbic acid": {
                    "unit": "mg",
                    "amount": 39.13
                },
                "Cholesterol": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Fatty acids, total trans": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Fatty acids, total saturated": {
                    "unit": "g",
                    "amount": 5.105
                },
                "Alcohol, ethyl": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Water": {
                    "unit": "g",
                    "amount": 108.65
                },
                "Caffeine": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Theobromine": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Magnesium, Mg": {
                    "unit": "mg",
                    "amount": 8.5958
                },
                "Phosphorus, P": {
                    "unit": "mg",
                    "amount": 20.256
                },
                "Potassium, K": {
                    "unit": "mg",
                    "amount": 154.62
                },
                "Zinc, Zn": {
                    "unit": "mg",
                    "amount": 0.1526
                },
                "Copper, Cu": {
                    "unit": "mg",
                    "amount": 0.0394
                },
                "Selenium, Se": {
                    "unit": "µg",
                    "amount": 0.04
                },
                "Retinol": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Vitamin A, RAE": {
                    "unit": "µg",
                    "amount": 30.0
                },
                "Carotene, beta": {
                    "unit": "µg",
                    "amount": 315.8
                },
                "Carotene, alpha": {
                    "unit": "µg",
                    "amount": 6.4
                },
                "Vitamin E (alpha-tocopherol)": {
                    "unit": "mg",
                    "amount": 0.396
                },
                "Vitamin D (D2 + D3)": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Cryptoxanthin, beta": {
                    "unit": "µg",
                    "amount": 79.0
                },
                "Lycopene": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Lutein + zeaxanthin": {
                    "unit": "µg",
                    "amount": 181.0
                },
                "Thiamin": {
                    "unit": "mg",
                    "amount": 0.0568
                },
                "Riboflavin": {
                    "unit": "mg",
                    "amount": 0.072
                },
                "Niacin": {
                    "unit": "mg",
                    "amount": 0.3656
                },
                "Vitamin B-6": {
                    "unit": "mg",
                    "amount": 0.1092
                },
                "Folate, total": {
                    "unit": "µg",
                    "amount": 14.4
                },
                "Vitamin B-12": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Choline, total": {
                    "unit": "mg",
                    "amount": 1.84
                },
                "Vitamin K (phylloquinone)": {
                    "unit": "µg",
                    "amount": 15.81
                },
                "Folic acid": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Folate, food": {
                    "unit": "µg",
                    "amount": 9.6
                },
                "Folate, DFE": {
                    "unit": "µg",
                    "amount": 9.6
                },
                "Vitamin E, added": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Vitamin B-12, added": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "SFA 4:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 6:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 8:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 10:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 12:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 14:0": {
                    "unit": "g",
                    "amount": 0.0
                },
                "SFA 16:0": {
                    "unit": "g",
                    "amount": 0.016
                },
                "SFA 18:0": {
                    "unit": "g",
                    "amount": 0.004
                },
                "MUFA 18:1": {
                    "unit": "g",
                    "amount": 0.004
                },
                "PUFA 18:2": {
                    "unit": "g",
                    "amount": 0.024
                },
                "PUFA 18:3": {
                    "unit": "g",
                    "amount": 0.012
                },
                "PUFA 20:4": {
                    "unit": "g",
                    "amount": 0.0
                },
                "PUFA 22:6 n-3 (DHA)": {
                    "unit": "g",
                    "amount": 0.0
                },
                "MUFA 16:1": {
                    "unit": "g",
                    "amount": 0.0
                },
                "PUFA 18:4": {
                    "unit": "g",
                    "amount": 0.0
                },
                "MUFA 20:1": {
                    "unit": "g",
                    "amount": 0.0
                },
                "PUFA 20:5 n-3 (EPA)": {
                    "unit": "g",
                    "amount": 0.0
                },
                "MUFA 22:1": {
                    "unit": "g",
                    "amount": 0.0
                },
                "PUFA 22:5 n-3 (DPA)": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Fatty acids, total monounsaturated": {
                    "unit": "g",
                    "amount": 0.94
                },
                "Fatty acids, total polyunsaturated": {
                    "unit": "g",
                    "amount": 1.908
                },
                "Nitrogen": {
                    "unit": "g",
                    "amount": 0.0696
                },
                "Manganese, Mn": {
                    "unit": "mg",
                    "amount": 0.0504
                },
                "Ash": {
                    "unit": "g",
                    "amount": 1.5216
                },
                "Energy (Atwater General Factors)": {
                    "unit": "kcal",
                    "amount": 3.078
                },
                "Energy (Atwater Specific Factors)": {
                    "unit": "kcal",
                    "amount": 2.61
                },
                "Vitamin K (Menaquinone-4)": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Vitamin K (Dihydrophylloquinone)": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Lactose": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Galactose": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Sucrose": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Maltose": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Glucose": {
                    "unit": "g",
                    "amount": 0.378
                },
                "Pantothenic acid": {
                    "unit": "mg",
                    "amount": 0.12
                },
                "Fructose": {
                    "unit": "g",
                    "amount": 0.39
                },
                "Tocopherol, delta": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Tocotrienol, delta": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Tocotrienol, gamma": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Tocotrienol, beta": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Tocopherol, beta": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Tocotrienol, alpha": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Tocopherol, gamma": {
                    "unit": "mg",
                    "amount": 0.024
                },
                "Sugars, Total": {
                    "unit": "g",
                    "amount": 0.768
                }
            }
        }
    },
    "image_processing_time": 34.204191197999535,
    "search_time": 8.38341648000096,
    "summary_time": 0.0018951370002469048
},
{
    "summary": {
        "identified_foods": [
            {
                "food_name": "eggs benedict",
                "portion_type": "plate",
                "portion_quantity": 1,
                "gram_weight": 300,
                "ingredients": [
                    {
                        "ingredient_name": "english muffin",
                        "portion_type": "piece",
                        "portion_quantity": 2,
                        "gram_weight": 120,
                        "usda_food_name": "Muffin, english"
                    },
                    {
                        "ingredient_name": "ham",
                        "portion_type": "slice",
                        "portion_quantity": 2,
                        "gram_weight": 60,
                        "usda_food_name": "Ham, sliced, cooked"
                    },
                    {
                        "ingredient_name": "egg",
                        "portion_type": "piece",
                        "portion_quantity": 2,
                        "gram_weight": 100,
                        "usda_food_name": "Egg, whole, poached"
                    },
                    {
                        "ingredient_name": "hollandaise sauce",
                        "portion_type": "tablespoon",
                        "portion_quantity": 4,
                        "gram_weight": 60
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "eggs florentine",
                        "portion_quantity": 2,
                        "portion_type": "piece",
                        "gram_weight": 250,
                        "usda_food_name": "Eggs Florentine",
                        "ingredients": [
                            {
                                "ingredient_name": "English muffin",
                                "portion_type": "piece",
                                "portion_quantity": 2,
                                "gram_weight": 120,
                                "usda_food_name": "English muffin"
                            },
                            {
                                "ingredient_name": "poached egg",
                                "portion_type": "piece",
                                "portion_quantity": 2,
                                "gram_weight": 100,
                                "usda_food_name": "Egg, poached"
                            },
                            {
                                "ingredient_name": "spinach",
                                "portion_type": "gram",
                                "portion_quantity": 30,
                                "gram_weight": 30,
                                "usda_food_name": "Spinach"
                            },
                            {
                                "ingredient_name": "hollandaise sauce",
                                "portion_type": "tablespoon",
                                "portion_quantity": 3,
                                "gram_weight": 45
                            }
                        ]
                    },
                    {
                        "food_name": "crab cakes benedict",
                        "portion_quantity": 2,
                        "portion_type": "piece",
                        "gram_weight": 280,
                        "usda_food_name": "Crab Cakes Benedict",
                        "ingredients": [
                            {
                                "ingredient_name": "crab cake",
                                "portion_type": "piece",
                                "portion_quantity": 2,
                                "gram_weight": 160
                            },
                            {
                                "ingredient_name": "poached egg",
                                "portion_type": "piece",
                                "portion_quantity": 2,
                                "gram_weight": 100,
                                "usda_food_name": "Egg, poached"
                            },
                            {
                                "ingredient_name": "hollandaise sauce",
                                "portion_type": "tablespoon",
                                "portion_quantity": 3,
                                "gram_weight": 45
                            }
                        ]
                    },
                    {
                        "food_name": "smoked salmon benedict",
                        "portion_quantity": 2,
                        "portion_type": "piece",
                        "gram_weight": 270,
                        "usda_food_name": "Smoked Salmon Benedict",
                        "ingredients": [
                            {
                                "ingredient_name": "English muffin",
                                "portion_type": "piece",
                                "portion_quantity": 2,
                                "gram_weight": 120,
                                "usda_food_name": "English muffin"
                            },
                            {
                                "ingredient_name": "poached egg",
                                "portion_type": "piece",
                                "portion_quantity": 2,
                                "gram_weight": 100,
                                "usda_food_name": "Egg, poached"
                            },
                            {
                                "ingredient_name": "smoked salmon",
                                "portion_type": "gram",
                                "portion_quantity": 50,
                                "gram_weight": 50,
                                "usda_food_name": "Salmon, smoked"
                            },
                            {
                                "ingredient_name": "hollandaise sauce",
                                "portion_type": "tablespoon",
                                "portion_quantity": 3,
                                "gram_weight": 45
                            }
                        ]
                    },
                    {
                        "food_name": "classic eggs benedict with turkey",
                        "portion_quantity": 2,
                        "portion_type": "piece",
                        "gram_weight": 260,
                        "usda_food_name": "Eggs Benedict with Turkey",
                        "ingredients": [
                            {
                                "ingredient_name": "English muffin",
                                "portion_type": "piece",
                                "portion_quantity": 2,
                                "gram_weight": 120,
                                "usda_food_name": "English muffin"
                            },
                            {
                                "ingredient_name": "poached egg",
                                "portion_type": "piece",
                                "portion_quantity": 2,
                                "gram_weight": 100,
                                "usda_food_name": "Egg, poached"
                            },
                            {
                                "ingredient_name": "turkey slice",
                                "portion_type": "slice",
                                "portion_quantity": 2,
                                "gram_weight": 40,
                                "usda_food_name": "Turkey, sliced"
                            },
                            {
                                "ingredient_name": "hollandaise sauce",
                                "portion_type": "tablespoon",
                                "portion_quantity": 3,
                                "gram_weight": 45
                            }
                        ]
                    },
                    {
                        "food_name": "avocado eggs benedict",
                        "portion_quantity": 2,
                        "portion_type": "piece",
                        "gram_weight": 255,
                        "usda_food_name": "Avocado Eggs Benedict",
                        "ingredients": [
                            {
                                "ingredient_name": "English muffin",
                                "portion_type": "piece",
                                "portion_quantity": 2,
                                "gram_weight": 120,
                                "usda_food_name": "English muffin"
                            },
                            {
                                "ingredient_name": "poached egg",
                                "portion_type": "piece",
                                "portion_quantity": 2,
                                "gram_weight": 100,
                                "usda_food_name": "Egg, poached"
                            },
                            {
                                "ingredient_name": "avocado slice",
                                "portion_type": "slice",
                                "portion_quantity": 2,
                                "gram_weight": 35,
                                "usda_food_name": "Avocado"
                            },
                            {
                                "ingredient_name": "hollandaise sauce",
                                "portion_type": "tablespoon",
                                "portion_quantity": 3,
                                "gram_weight": 45
                            }
                        ]
                    }
                ]
            },
            {
                "food_name": "cantaloupe melon",
                "portion_type": "slice",
                "portion_quantity": 1,
                "gram_weight": 80,
                "usda_food_name": "Melons, cantaloupe, raw",
                "ingredients": [],
                "alternatives": [
                    {
                        "food_name": "honeydew melon",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 500,
                        "usda_food_name": "Melons, honeydew, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "honeydew melon",
                                "portion_type": "piece",
                                "portion_quantity": 1,
                                "gram_weight": 500,
                                "usda_food_name": "Melons, honeydew, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "papaya",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 500,
                        "usda_food_name": "Papayas, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "papaya",
                                "portion_type": "piece",
                                "portion_quantity": 1,
                                "gram_weight": 500,
                                "usda_food_name": "Papayas, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "canary melon",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 500,
                        "usda_food_name": "Melons, canary, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "canary melon",
                                "portion_type": "piece",
                                "portion_quantity": 1,
                                "gram_weight": 500,
                                "usda_food_name": "Melons, canary, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "galia melon",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 500,
                        "usda_food_name": "Melons, galia, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "galia melon",
                                "portion_type": "piece",
                                "portion_quantity": 1,
                                "gram_weight": 500,
                                "usda_food_name": "Melons, galia, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "persian melon",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 500,
                        "usda_food_name": "Melons, persian, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "persian melon",
                                "portion_type": "piece",
                                "portion_quantity": 1,
                                "gram_weight": 500,
                                "usda_food_name": "Melons, persian, raw"
                            }
                        ]
                    }
                ]
            },
            {
                "food_name": "grapes",
                "portion_type": "cup",
                "portion_quantity": 0.25,
                "gram_weight": 37,
                "usda_food_name": "Grapes, raw",
                "ingredients": [],
                "alternatives": [
                    {
                        "food_name": "cherries",
                        "portion_quantity": 20,
                        "portion_type": "piece",
                        "gram_weight": 200,
                        "usda_food_name": "Cherries, sweet, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "Cherries",
                                "portion_type": "piece",
                                "portion_quantity": 20,
                                "gram_weight": 200,
                                "usda_food_name": "Cherries, sweet, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "blueberries",
                        "portion_quantity": 1,
                        "portion_type": "cup",
                        "gram_weight": 148,
                        "usda_food_name": "Blueberries, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "Blueberries",
                                "portion_type": "cup",
                                "portion_quantity": 1,
                                "gram_weight": 148,
                                "usda_food_name": "Blueberries, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "red grapes",
                        "portion_quantity": 20,
                        "portion_type": "piece",
                        "gram_weight": 200,
                        "usda_food_name": "Grapes, red or green, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "Red grapes",
                                "portion_type": "piece",
                                "portion_quantity": 20,
                                "gram_weight": 200,
                                "usda_food_name": "Grapes, red or green, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "green grapes",
                        "portion_quantity": 20,
                        "portion_type": "piece",
                        "gram_weight": 200,
                        "usda_food_name": "Grapes, green, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "Green grapes",
                                "portion_type": "piece",
                                "portion_quantity": 20,
                                "gram_weight": 200,
                                "usda_food_name": "Grapes, green, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "cranberries",
                        "portion_quantity": 1,
                        "portion_type": "cup",
                        "gram_weight": 100,
                        "usda_food_name": "Cranberries, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "Cranberries",
                                "portion_type": "cup",
                                "portion_quantity": 1,
                                "gram_weight": 100,
                                "usda_food_name": "Cranberries, raw"
                            }
                        ]
                    }
                ]
            }
        ],
        "matched_entries": {
            "grapes": {
                "db_matched_item": "Grapes, raw",
                "database": "survey",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 0.074,
                        "per_100_gram": 0.2
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 7.178,
                        "per_100_gram": 19.4
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 30.71,
                        "per_100_gram": 83.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 0.333,
                        "per_100_gram": 0.9
                    }
                },
                "micro_nutrients": {
                    "Alcohol, ethyl": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Water": {
                        "unit": "g",
                        "amount": 29.23,
                        "per_100_gram": 79.0
                    },
                    "Caffeine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Theobromine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 6.179,
                        "per_100_gram": 16.7
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 0.333,
                        "per_100_gram": 0.9
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 3.7,
                        "per_100_gram": 10.0
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 0.0666,
                        "per_100_gram": 0.18
                    },
                    "Magnesium, Mg": {
                        "unit": "mg",
                        "amount": 2.96,
                        "per_100_gram": 8.0
                    },
                    "Phosphorus, P": {
                        "unit": "mg",
                        "amount": 8.88,
                        "per_100_gram": 24.0
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 82.88,
                        "per_100_gram": 224.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 1.85,
                        "per_100_gram": 5.0
                    },
                    "Zinc, Zn": {
                        "unit": "mg",
                        "amount": 0.0148,
                        "per_100_gram": 0.04
                    },
                    "Copper, Cu": {
                        "unit": "mg",
                        "amount": 0.0259,
                        "per_100_gram": 0.07
                    },
                    "Selenium, Se": {
                        "unit": "µg",
                        "amount": 0.037,
                        "per_100_gram": 0.1
                    },
                    "Retinol": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin A, RAE": {
                        "unit": "µg",
                        "amount": 1.11,
                        "per_100_gram": 3.0
                    },
                    "Carotene, beta": {
                        "unit": "µg",
                        "amount": 14.43,
                        "per_100_gram": 39.0
                    },
                    "Carotene, alpha": {
                        "unit": "µg",
                        "amount": 0.37,
                        "per_100_gram": 1.0
                    },
                    "Vitamin E (alpha-tocopherol)": {
                        "unit": "mg",
                        "amount": 0.0703,
                        "per_100_gram": 0.19
                    },
                    "Vitamin D (D2 + D3)": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cryptoxanthin, beta": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Lycopene": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Lutein + zeaxanthin": {
                        "unit": "µg",
                        "amount": 26.64,
                        "per_100_gram": 72.0
                    },
                    "Vitamin C, total ascorbic acid": {
                        "unit": "mg",
                        "amount": 1.184,
                        "per_100_gram": 3.2
                    },
                    "Thiamin": {
                        "unit": "mg",
                        "amount": 0.0259,
                        "per_100_gram": 0.07
                    },
                    "Riboflavin": {
                        "unit": "mg",
                        "amount": 0.0259,
                        "per_100_gram": 0.07
                    },
                    "Niacin": {
                        "unit": "mg",
                        "amount": 0.0703,
                        "per_100_gram": 0.19
                    },
                    "Vitamin B-6": {
                        "unit": "mg",
                        "amount": 0.0333,
                        "per_100_gram": 0.09
                    },
                    "Folate, total": {
                        "unit": "µg",
                        "amount": 0.74,
                        "per_100_gram": 2.0
                    },
                    "Vitamin B-12": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Choline, total": {
                        "unit": "mg",
                        "amount": 2.072,
                        "per_100_gram": 5.6
                    },
                    "Vitamin K (phylloquinone)": {
                        "unit": "µg",
                        "amount": 5.402,
                        "per_100_gram": 14.6
                    },
                    "Folic acid": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Folate, food": {
                        "unit": "µg",
                        "amount": 0.74,
                        "per_100_gram": 2.0
                    },
                    "Folate, DFE": {
                        "unit": "µg",
                        "amount": 0.74,
                        "per_100_gram": 2.0
                    },
                    "Vitamin E, added": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin B-12, added": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 0.0185,
                        "per_100_gram": 0.05
                    },
                    "SFA 4:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 6:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 8:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 10:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 12:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 14:0": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "SFA 16:0": {
                        "unit": "g",
                        "amount": 0.0185,
                        "per_100_gram": 0.05
                    },
                    "SFA 18:0": {
                        "unit": "g",
                        "amount": 0.0037,
                        "per_100_gram": 0.01
                    },
                    "MUFA 18:1": {
                        "unit": "g",
                        "amount": 0.0037,
                        "per_100_gram": 0.01
                    },
                    "PUFA 18:2": {
                        "unit": "g",
                        "amount": 0.0148,
                        "per_100_gram": 0.04
                    },
                    "PUFA 18:3": {
                        "unit": "g",
                        "amount": 0.0037,
                        "per_100_gram": 0.01
                    },
                    "PUFA 20:4": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 22:6 n-3 (DHA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 16:1": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 18:4": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 20:1": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 20:5 n-3 (EPA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 22:1": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 22:5 n-3 (DPA)": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total monounsaturated": {
                        "unit": "g",
                        "amount": 0.0037,
                        "per_100_gram": 0.01
                    },
                    "Fatty acids, total polyunsaturated": {
                        "unit": "g",
                        "amount": 0.0185,
                        "per_100_gram": 0.05
                    }
                },
                "ingredients": "Grapes, green, seedless, raw, Grapes, red, seedless, raw",
                "nutrition_generation_time": null
            },
            "cantaloupe melon": {
                "db_matched_item": "Melons, cantaloupe, raw",
                "database": "foundation",
                "macro_nutrients": {
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 6.528,
                        "per_100_gram": 8.16
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 27.2,
                        "per_100_gram": 34.0
                    },
                    "Fat": {
                        "unit": "g",
                        "amount": 0.144,
                        "per_100_gram": 0.18
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 0.656,
                        "per_100_gram": 0.82
                    }
                },
                "micro_nutrients": {
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 24.0,
                        "per_100_gram": 30.0
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 125.6,
                        "per_100_gram": 157.0
                    },
                    "Cryptoxanthin, beta": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Lycopene": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin C, total ascorbic acid": {
                        "unit": "mg",
                        "amount": 8.72,
                        "per_100_gram": 10.9
                    },
                    "Thiamin": {
                        "unit": "mg",
                        "amount": 0.04,
                        "per_100_gram": 0.05
                    },
                    "Riboflavin": {
                        "unit": "mg",
                        "amount": 0.024,
                        "per_100_gram": 0.03
                    },
                    "Folate, total": {
                        "unit": "µg",
                        "amount": 11.2,
                        "per_100_gram": 14.0
                    },
                    "Galactose": {
                        "unit": "g",
                        "amount": 0.048,
                        "per_100_gram": 0.06
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 0.64,
                        "per_100_gram": 0.8
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 0.304,
                        "per_100_gram": 0.38
                    },
                    "Magnesium, Mg": {
                        "unit": "mg",
                        "amount": 10.4,
                        "per_100_gram": 13.0
                    },
                    "Phosphorus, P": {
                        "unit": "mg",
                        "amount": 13.6,
                        "per_100_gram": 17.0
                    },
                    "Copper, Cu": {
                        "unit": "mg",
                        "amount": 0.072,
                        "per_100_gram": 0.09
                    },
                    "Manganese, Mn": {
                        "unit": "mg",
                        "amount": 0.04,
                        "per_100_gram": 0.05
                    },
                    "Vitamin K (Dihydrophylloquinone)": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin K (phylloquinone)": {
                        "unit": "µg",
                        "amount": 2.16,
                        "per_100_gram": 2.7
                    },
                    "Vitamin A, RAE": {
                        "unit": "µg",
                        "amount": 185.6,
                        "per_100_gram": 232.0
                    },
                    "Carotene, beta": {
                        "unit": "µg",
                        "amount": 2224.0,
                        "per_100_gram": 2780.0
                    },
                    "Carotene, alpha": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Tryptophan": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Threonine": {
                        "unit": "g",
                        "amount": 0.008,
                        "per_100_gram": 0.01
                    },
                    "Methionine": {
                        "unit": "g",
                        "amount": 0.008,
                        "per_100_gram": 0.01
                    },
                    "Phenylalanine": {
                        "unit": "g",
                        "amount": 0.016,
                        "per_100_gram": 0.02
                    },
                    "Tyrosine": {
                        "unit": "g",
                        "amount": 0.008,
                        "per_100_gram": 0.01
                    },
                    "Alanine": {
                        "unit": "g",
                        "amount": 0.064,
                        "per_100_gram": 0.08
                    },
                    "Glutamic acid": {
                        "unit": "g",
                        "amount": 0.136,
                        "per_100_gram": 0.17
                    },
                    "Glycine": {
                        "unit": "g",
                        "amount": 0.016,
                        "per_100_gram": 0.02
                    },
                    "Proline": {
                        "unit": "g",
                        "amount": 0.016,
                        "per_100_gram": 0.02
                    },
                    "Ash": {
                        "unit": "g",
                        "amount": 0.504,
                        "per_100_gram": 0.63
                    },
                    "Starch": {
                        "unit": "g",
                        "amount": 0.016,
                        "per_100_gram": 0.02
                    },
                    "Fructose": {
                        "unit": "g",
                        "amount": 1.92,
                        "per_100_gram": 2.4
                    },
                    "Lactose": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Sucrose": {
                        "unit": "g",
                        "amount": 2.656,
                        "per_100_gram": 3.32
                    },
                    "Glucose": {
                        "unit": "g",
                        "amount": 1.664,
                        "per_100_gram": 2.08
                    },
                    "Maltose": {
                        "unit": "g",
                        "amount": 0.016,
                        "per_100_gram": 0.02
                    },
                    "Water": {
                        "unit": "g",
                        "amount": 72.16,
                        "per_100_gram": 90.2
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 7.2,
                        "per_100_gram": 9.0
                    },
                    "Selenium, Se": {
                        "unit": "µg",
                        "amount": 1.36,
                        "per_100_gram": 1.7
                    },
                    "Zinc, Zn": {
                        "unit": "mg",
                        "amount": 0.352,
                        "per_100_gram": 0.44
                    },
                    "Lutein + zeaxanthin": {
                        "unit": "µg",
                        "amount": 25.6,
                        "per_100_gram": 32.0
                    },
                    "Niacin": {
                        "unit": "mg",
                        "amount": 0.552,
                        "per_100_gram": 0.69
                    },
                    "Pantothenic acid": {
                        "unit": "mg",
                        "amount": 0.072,
                        "per_100_gram": 0.09
                    },
                    "Vitamin B-6": {
                        "unit": "mg",
                        "amount": 0.032,
                        "per_100_gram": 0.04
                    },
                    "Isoleucine": {
                        "unit": "g",
                        "amount": 0.016,
                        "per_100_gram": 0.02
                    },
                    "Leucine": {
                        "unit": "g",
                        "amount": 0.016,
                        "per_100_gram": 0.02
                    },
                    "Lysine": {
                        "unit": "g",
                        "amount": 0.016,
                        "per_100_gram": 0.02
                    },
                    "Cystine": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Valine": {
                        "unit": "g",
                        "amount": 0.024,
                        "per_100_gram": 0.03
                    },
                    "Arginine": {
                        "unit": "g",
                        "amount": 0.016,
                        "per_100_gram": 0.02
                    },
                    "Histidine": {
                        "unit": "g",
                        "amount": 0.008,
                        "per_100_gram": 0.01
                    },
                    "Aspartic acid": {
                        "unit": "g",
                        "amount": 0.088,
                        "per_100_gram": 0.11
                    },
                    "Serine": {
                        "unit": "g",
                        "amount": 0.024,
                        "per_100_gram": 0.03
                    },
                    "Fiber, soluble": {
                        "unit": "g",
                        "amount": 0.24,
                        "per_100_gram": 0.3
                    },
                    "Fiber, insoluble": {
                        "unit": "g",
                        "amount": 0.4,
                        "per_100_gram": 0.5
                    },
                    "Nitrogen": {
                        "unit": "g",
                        "amount": 0.104,
                        "per_100_gram": 0.13
                    },
                    "Sugars, Total": {
                        "unit": "g",
                        "amount": 6.304,
                        "per_100_gram": 7.88
                    },
                    "Carbohydrate, by summation": {
                        "unit": "g",
                        "amount": 6.952,
                        "per_100_gram": 8.69
                    }
                },
                "ingredients": "",
                "nutrition_generation_time": null
            },
            "eggs benedict": {
                "db_matched_item": "Egg, Benedict",
                "database": "survey",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 66.3,
                        "per_100_gram": 22.1
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 25.44,
                        "per_100_gram": 8.48
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 864.0,
                        "per_100_gram": 288.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 41.4,
                        "per_100_gram": 13.8
                    }
                },
                "micro_nutrients": {
                    "Alcohol, ethyl": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Water": {
                        "unit": "g",
                        "amount": 160.5,
                        "per_100_gram": 53.5
                    },
                    "Caffeine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Theobromine": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 3.51,
                        "per_100_gram": 1.17
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 1.8,
                        "per_100_gram": 0.6
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 174.0,
                        "per_100_gram": 58.0
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 4.68,
                        "per_100_gram": 1.56
                    },
                    "Magnesium, Mg": {
                        "unit": "mg",
                        "amount": 45.0,
                        "per_100_gram": 15.0
                    },
                    "Phosphorus, P": {
                        "unit": "mg",
                        "amount": 555.0,
                        "per_100_gram": 185.0
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 975.0,
                        "per_100_gram": 325.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 1404.0,
                        "per_100_gram": 468.0
                    },
                    "Zinc, Zn": {
                        "unit": "mg",
                        "amount": 3.57,
                        "per_100_gram": 1.19
                    },
                    "Copper, Cu": {
                        "unit": "mg",
                        "amount": 0.15,
                        "per_100_gram": 0.05
                    },
                    "Selenium, Se": {
                        "unit": "µg",
                        "amount": 91.2,
                        "per_100_gram": 30.4
                    },
                    "Retinol": {
                        "unit": "µg",
                        "amount": 684.0,
                        "per_100_gram": 228.0
                    },
                    "Vitamin A, RAE": {
                        "unit": "µg",
                        "amount": 696.0,
                        "per_100_gram": 232.0
                    },
                    "Carotene, beta": {
                        "unit": "µg",
                        "amount": 147.0,
                        "per_100_gram": 49.0
                    },
                    "Carotene, alpha": {
                        "unit": "µg",
                        "amount": 12.0,
                        "per_100_gram": 4.0
                    },
                    "Vitamin E (alpha-tocopherol)": {
                        "unit": "mg",
                        "amount": 3.42,
                        "per_100_gram": 1.14
                    },
                    "Vitamin D (D2 + D3)": {
                        "unit": "µg",
                        "amount": 4.2,
                        "per_100_gram": 1.4
                    },
                    "Cryptoxanthin, beta": {
                        "unit": "µg",
                        "amount": 24.0,
                        "per_100_gram": 8.0
                    },
                    "Lycopene": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Lutein + zeaxanthin": {
                        "unit": "µg",
                        "amount": 747.0,
                        "per_100_gram": 249.0
                    },
                    "Vitamin C, total ascorbic acid": {
                        "unit": "mg",
                        "amount": 4.2,
                        "per_100_gram": 1.4
                    },
                    "Thiamin": {
                        "unit": "mg",
                        "amount": 0.78,
                        "per_100_gram": 0.26
                    },
                    "Riboflavin": {
                        "unit": "mg",
                        "amount": 0.72,
                        "per_100_gram": 0.24
                    },
                    "Niacin": {
                        "unit": "mg",
                        "amount": 9.6,
                        "per_100_gram": 3.2
                    },
                    "Vitamin B-6": {
                        "unit": "mg",
                        "amount": 0.36,
                        "per_100_gram": 0.12
                    },
                    "Folate, total": {
                        "unit": "µg",
                        "amount": 123.0,
                        "per_100_gram": 41.0
                    },
                    "Vitamin B-12": {
                        "unit": "µg",
                        "amount": 1.47,
                        "per_100_gram": 0.49
                    },
                    "Choline, total": {
                        "unit": "mg",
                        "amount": 504.0,
                        "per_100_gram": 168.0
                    },
                    "Vitamin K (phylloquinone)": {
                        "unit": "µg",
                        "amount": 10.5,
                        "per_100_gram": 3.5
                    },
                    "Folic acid": {
                        "unit": "µg",
                        "amount": 24.0,
                        "per_100_gram": 8.0
                    },
                    "Folate, food": {
                        "unit": "µg",
                        "amount": 99.0,
                        "per_100_gram": 33.0
                    },
                    "Folate, DFE": {
                        "unit": "µg",
                        "amount": 138.0,
                        "per_100_gram": 46.0
                    },
                    "Vitamin E, added": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin B-12, added": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 813.0,
                        "per_100_gram": 271.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 30.9,
                        "per_100_gram": 10.3
                    },
                    "SFA 4:0": {
                        "unit": "g",
                        "amount": 1.05,
                        "per_100_gram": 0.35
                    },
                    "SFA 6:0": {
                        "unit": "g",
                        "amount": 0.75,
                        "per_100_gram": 0.25
                    },
                    "SFA 8:0": {
                        "unit": "g",
                        "amount": 0.45,
                        "per_100_gram": 0.15
                    },
                    "SFA 10:0": {
                        "unit": "g",
                        "amount": 0.99,
                        "per_100_gram": 0.33
                    },
                    "SFA 12:0": {
                        "unit": "g",
                        "amount": 1.17,
                        "per_100_gram": 0.39
                    },
                    "SFA 14:0": {
                        "unit": "g",
                        "amount": 3.78,
                        "per_100_gram": 1.26
                    },
                    "SFA 16:0": {
                        "unit": "g",
                        "amount": 15.84,
                        "per_100_gram": 5.28
                    },
                    "SFA 18:0": {
                        "unit": "g",
                        "amount": 5.94,
                        "per_100_gram": 1.98
                    },
                    "MUFA 18:1": {
                        "unit": "g",
                        "amount": 16.86,
                        "per_100_gram": 5.62
                    },
                    "PUFA 18:2": {
                        "unit": "g",
                        "amount": 5.25,
                        "per_100_gram": 1.75
                    },
                    "PUFA 18:3": {
                        "unit": "g",
                        "amount": 0.36,
                        "per_100_gram": 0.12
                    },
                    "PUFA 20:4": {
                        "unit": "g",
                        "amount": 0.21,
                        "per_100_gram": 0.07
                    },
                    "PUFA 22:6 n-3 (DHA)": {
                        "unit": "g",
                        "amount": 0.03,
                        "per_100_gram": 0.01
                    },
                    "MUFA 16:1": {
                        "unit": "g",
                        "amount": 1.02,
                        "per_100_gram": 0.34
                    },
                    "PUFA 18:4": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "MUFA 20:1": {
                        "unit": "g",
                        "amount": 0.12,
                        "per_100_gram": 0.04
                    },
                    "PUFA 20:5 n-3 (EPA)": {
                        "unit": "g",
                        "amount": 0.03,
                        "per_100_gram": 0.01
                    },
                    "MUFA 22:1": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "PUFA 22:5 n-3 (DPA)": {
                        "unit": "g",
                        "amount": 0.03,
                        "per_100_gram": 0.01
                    },
                    "Fatty acids, total monounsaturated": {
                        "unit": "g",
                        "amount": 18.45,
                        "per_100_gram": 6.15
                    },
                    "Fatty acids, total polyunsaturated": {
                        "unit": "g",
                        "amount": 6.12,
                        "per_100_gram": 2.04
                    }
                },
                "ingredients": "Canadian bacon, cooked, pan-fried, Muffins, English, plain, enriched, with ca prop (includes sourdough), Egg, whole, boiled or poached, Margarine, stick, Hollandaise sauce",
                "nutrition_generation_time": null
            }
        },
        "nutrition_summary": {
            "macro_nutrients": {
                "Fat": {
                    "unit": "g",
                    "amount": 66.518
                },
                "Carbohydrate": {
                    "unit": "g",
                    "amount": 39.146
                },
                "calories": {
                    "unit": "kcal",
                    "amount": 921.91
                },
                "Protein": {
                    "unit": "g",
                    "amount": 42.389
                }
            },
            "micro_nutrients": {
                "Alcohol, ethyl": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Water": {
                    "unit": "g",
                    "amount": 261.89
                },
                "Caffeine": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Theobromine": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Total Sugars": {
                    "unit": "g",
                    "amount": 9.689
                },
                "Fiber, total dietary": {
                    "unit": "g",
                    "amount": 2.773
                },
                "Calcium, Ca": {
                    "unit": "mg",
                    "amount": 184.9
                },
                "Iron, Fe": {
                    "unit": "mg",
                    "amount": 5.0506
                },
                "Magnesium, Mg": {
                    "unit": "mg",
                    "amount": 58.36
                },
                "Phosphorus, P": {
                    "unit": "mg",
                    "amount": 577.48
                },
                "Potassium, K": {
                    "unit": "mg",
                    "amount": 1183.48
                },
                "Sodium, Na": {
                    "unit": "mg",
                    "amount": 1429.85
                },
                "Zinc, Zn": {
                    "unit": "mg",
                    "amount": 3.9368
                },
                "Copper, Cu": {
                    "unit": "mg",
                    "amount": 0.2479
                },
                "Selenium, Se": {
                    "unit": "µg",
                    "amount": 92.597
                },
                "Retinol": {
                    "unit": "µg",
                    "amount": 684.0
                },
                "Vitamin A, RAE": {
                    "unit": "µg",
                    "amount": 882.71
                },
                "Carotene, beta": {
                    "unit": "µg",
                    "amount": 2385.43
                },
                "Carotene, alpha": {
                    "unit": "µg",
                    "amount": 12.37
                },
                "Vitamin E (alpha-tocopherol)": {
                    "unit": "mg",
                    "amount": 3.4903
                },
                "Vitamin D (D2 + D3)": {
                    "unit": "µg",
                    "amount": 4.2
                },
                "Cryptoxanthin, beta": {
                    "unit": "µg",
                    "amount": 24.0
                },
                "Lycopene": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Lutein + zeaxanthin": {
                    "unit": "µg",
                    "amount": 799.24
                },
                "Vitamin C, total ascorbic acid": {
                    "unit": "mg",
                    "amount": 14.104
                },
                "Thiamin": {
                    "unit": "mg",
                    "amount": 0.8459
                },
                "Riboflavin": {
                    "unit": "mg",
                    "amount": 0.7699
                },
                "Niacin": {
                    "unit": "mg",
                    "amount": 10.2223
                },
                "Vitamin B-6": {
                    "unit": "mg",
                    "amount": 0.4253
                },
                "Folate, total": {
                    "unit": "µg",
                    "amount": 134.94
                },
                "Vitamin B-12": {
                    "unit": "µg",
                    "amount": 1.47
                },
                "Choline, total": {
                    "unit": "mg",
                    "amount": 506.072
                },
                "Vitamin K (phylloquinone)": {
                    "unit": "µg",
                    "amount": 18.062
                },
                "Folic acid": {
                    "unit": "µg",
                    "amount": 24.0
                },
                "Folate, food": {
                    "unit": "µg",
                    "amount": 99.74
                },
                "Folate, DFE": {
                    "unit": "µg",
                    "amount": 138.74
                },
                "Vitamin E, added": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Vitamin B-12, added": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Cholesterol": {
                    "unit": "mg",
                    "amount": 813.0
                },
                "Fatty acids, total saturated": {
                    "unit": "g",
                    "amount": 30.9185
                },
                "SFA 4:0": {
                    "unit": "g",
                    "amount": 1.05
                },
                "SFA 6:0": {
                    "unit": "g",
                    "amount": 0.75
                },
                "SFA 8:0": {
                    "unit": "g",
                    "amount": 0.45
                },
                "SFA 10:0": {
                    "unit": "g",
                    "amount": 0.99
                },
                "SFA 12:0": {
                    "unit": "g",
                    "amount": 1.17
                },
                "SFA 14:0": {
                    "unit": "g",
                    "amount": 3.78
                },
                "SFA 16:0": {
                    "unit": "g",
                    "amount": 15.8585
                },
                "SFA 18:0": {
                    "unit": "g",
                    "amount": 5.9437
                },
                "MUFA 18:1": {
                    "unit": "g",
                    "amount": 16.8637
                },
                "PUFA 18:2": {
                    "unit": "g",
                    "amount": 5.2648
                },
                "PUFA 18:3": {
                    "unit": "g",
                    "amount": 0.3637
                },
                "PUFA 20:4": {
                    "unit": "g",
                    "amount": 0.21
                },
                "PUFA 22:6 n-3 (DHA)": {
                    "unit": "g",
                    "amount": 0.03
                },
                "MUFA 16:1": {
                    "unit": "g",
                    "amount": 1.02
                },
                "PUFA 18:4": {
                    "unit": "g",
                    "amount": 0.0
                },
                "MUFA 20:1": {
                    "unit": "g",
                    "amount": 0.12
                },
                "PUFA 20:5 n-3 (EPA)": {
                    "unit": "g",
                    "amount": 0.03
                },
                "MUFA 22:1": {
                    "unit": "g",
                    "amount": 0.0
                },
                "PUFA 22:5 n-3 (DPA)": {
                    "unit": "g",
                    "amount": 0.03
                },
                "Fatty acids, total monounsaturated": {
                    "unit": "g",
                    "amount": 18.4537
                },
                "Fatty acids, total polyunsaturated": {
                    "unit": "g",
                    "amount": 6.1385
                },
                "Galactose": {
                    "unit": "g",
                    "amount": 0.048
                },
                "Manganese, Mn": {
                    "unit": "mg",
                    "amount": 0.04
                },
                "Vitamin K (Dihydrophylloquinone)": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Tryptophan": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Threonine": {
                    "unit": "g",
                    "amount": 0.008
                },
                "Methionine": {
                    "unit": "g",
                    "amount": 0.008
                },
                "Phenylalanine": {
                    "unit": "g",
                    "amount": 0.016
                },
                "Tyrosine": {
                    "unit": "g",
                    "amount": 0.008
                },
                "Alanine": {
                    "unit": "g",
                    "amount": 0.064
                },
                "Glutamic acid": {
                    "unit": "g",
                    "amount": 0.136
                },
                "Glycine": {
                    "unit": "g",
                    "amount": 0.016
                },
                "Proline": {
                    "unit": "g",
                    "amount": 0.016
                },
                "Ash": {
                    "unit": "g",
                    "amount": 0.504
                },
                "Starch": {
                    "unit": "g",
                    "amount": 0.016
                },
                "Fructose": {
                    "unit": "g",
                    "amount": 1.92
                },
                "Lactose": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Sucrose": {
                    "unit": "g",
                    "amount": 2.656
                },
                "Glucose": {
                    "unit": "g",
                    "amount": 1.664
                },
                "Maltose": {
                    "unit": "g",
                    "amount": 0.016
                },
                "Pantothenic acid": {
                    "unit": "mg",
                    "amount": 0.072
                },
                "Isoleucine": {
                    "unit": "g",
                    "amount": 0.016
                },
                "Leucine": {
                    "unit": "g",
                    "amount": 0.016
                },
                "Lysine": {
                    "unit": "g",
                    "amount": 0.016
                },
                "Cystine": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Valine": {
                    "unit": "g",
                    "amount": 0.024
                },
                "Arginine": {
                    "unit": "g",
                    "amount": 0.016
                },
                "Histidine": {
                    "unit": "g",
                    "amount": 0.008
                },
                "Aspartic acid": {
                    "unit": "g",
                    "amount": 0.088
                },
                "Serine": {
                    "unit": "g",
                    "amount": 0.024
                },
                "Fiber, soluble": {
                    "unit": "g",
                    "amount": 0.24
                },
                "Fiber, insoluble": {
                    "unit": "g",
                    "amount": 0.4
                },
                "Nitrogen": {
                    "unit": "g",
                    "amount": 0.104
                },
                "Sugars, Total": {
                    "unit": "g",
                    "amount": 6.304
                },
                "Carbohydrate, by summation": {
                    "unit": "g",
                    "amount": 6.952
                }
            }
        }
    },
    "image_processing_time": 49.92043733399987,
    "search_time": 1.5336112219993083,
    "summary_time": 0.00197749200015096
},
{
    "summary": {
        "identified_foods": [
            {
                "food_name": "chocolate mousse with whipped cream",
                "portion_type": "cup",
                "portion_quantity": 1,
                "gram_weight": 200,
                "ingredients": [
                    {
                        "ingredient_name": "chocolate mousse",
                        "portion_type": "gram",
                        "portion_quantity": 150,
                        "gram_weight": 150
                    },
                    {
                        "ingredient_name": "whipped cream",
                        "portion_type": "gram",
                        "portion_quantity": 30,
                        "gram_weight": 30
                    },
                    {
                        "ingredient_name": "chocolate shavings",
                        "portion_type": "gram",
                        "portion_quantity": 10,
                        "gram_weight": 10
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "chocolate pudding with whipped cream",
                        "portion_quantity": 1,
                        "portion_type": "serving",
                        "gram_weight": 150,
                        "usda_food_name": "Pudding, chocolate, ready-to-eat",
                        "ingredients": [
                            {
                                "ingredient_name": "Chocolate pudding",
                                "portion_type": "serving",
                                "portion_quantity": 1,
                                "gram_weight": 130,
                                "usda_food_name": "Pudding, chocolate, ready-to-eat"
                            },
                            {
                                "ingredient_name": "Whipped cream",
                                "portion_type": "tablespoon",
                                "portion_quantity": 2,
                                "gram_weight": 20,
                                "usda_food_name": "Cream, whipped, sweetened"
                            }
                        ]
                    },
                    {
                        "food_name": "chocolate mousse with cream cheese topping",
                        "portion_quantity": 1,
                        "portion_type": "serving",
                        "gram_weight": 160,
                        "usda_food_name": "",
                        "ingredients": [
                            {
                                "ingredient_name": "Chocolate mousse",
                                "portion_type": "serving",
                                "portion_quantity": 1,
                                "gram_weight": 140
                            },
                            {
                                "ingredient_name": "Cream cheese topping",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 20
                            }
                        ]
                    },
                    {
                        "food_name": "chocolate souffle with whipped cream",
                        "portion_quantity": 1,
                        "portion_type": "serving",
                        "gram_weight": 140,
                        "usda_food_name": "Souffle, chocolate",
                        "ingredients": [
                            {
                                "ingredient_name": "Chocolate souffle",
                                "portion_type": "serving",
                                "portion_quantity": 1,
                                "gram_weight": 120,
                                "usda_food_name": "Souffle, chocolate"
                            },
                            {
                                "ingredient_name": "Whipped cream",
                                "portion_type": "tablespoon",
                                "portion_quantity": 2,
                                "gram_weight": 20,
                                "usda_food_name": "Cream, whipped, sweetened"
                            }
                        ]
                    },
                    {
                        "food_name": "chocolate mousse with vanilla whipped cream",
                        "portion_quantity": 1,
                        "portion_type": "serving",
                        "gram_weight": 150,
                        "usda_food_name": "",
                        "ingredients": [
                            {
                                "ingredient_name": "Chocolate mousse",
                                "portion_type": "serving",
                                "portion_quantity": 1,
                                "gram_weight": 130
                            },
                            {
                                "ingredient_name": "Vanilla whipped cream",
                                "portion_type": "tablespoon",
                                "portion_quantity": 2,
                                "gram_weight": 20
                            }
                        ]
                    },
                    {
                        "food_name": "chocolate mousse with chocolate shavings and whipped cream",
                        "portion_quantity": 1,
                        "portion_type": "serving",
                        "gram_weight": 160,
                        "usda_food_name": "",
                        "ingredients": [
                            {
                                "ingredient_name": "Chocolate mousse",
                                "portion_type": "serving",
                                "portion_quantity": 1,
                                "gram_weight": 130
                            },
                            {
                                "ingredient_name": "Chocolate shavings",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 10
                            },
                            {
                                "ingredient_name": "Whipped cream",
                                "portion_type": "tablespoon",
                                "portion_quantity": 2,
                                "gram_weight": 20
                            }
                        ]
                    }
                ]
            }
        ],
        "matched_entries": {
            "chocolate mousse with whipped cream": {
                "db_matched_item": "CHOCOLATE MOUSSE, CHOCOLATE",
                "database": "branded",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 75.0,
                        "per_100_gram": 37.5
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 106.2,
                        "per_100_gram": 53.1
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 1188.0,
                        "per_100_gram": 594.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 12.5,
                        "per_100_gram": 6.25
                    }
                },
                "micro_nutrients": {
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 87.6,
                        "per_100_gram": 43.8
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 6.2,
                        "per_100_gram": 3.1
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 376.0,
                        "per_100_gram": 188.0
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 6.24,
                        "per_100_gram": 3.12
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 762.0,
                        "per_100_gram": 381.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 156.0,
                        "per_100_gram": 78.0
                    },
                    "Vitamin D (D2 + D3), International Units": {
                        "unit": "IU",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Sugars, added": {
                        "unit": "g",
                        "amount": 75.0,
                        "per_100_gram": 37.5
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 62.0,
                        "per_100_gram": 31.0
                    },
                    "Fatty acids, total trans": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 43.8,
                        "per_100_gram": 21.9
                    }
                },
                "ingredients": "MILK CHOCOLATE (SUGAR, DRY WHOLE MILK, COCOA BUTTER, CHOCOLATE LIQUOR, LACTOSE, SOY LECITHIN, NATURAL VANILLA FLAVOR), WHITE CHOCOLATE (SUGAR, COCOA BUTTER, DRY WHOLE MILK, NONFAT DRY MILK, BUTTERFAT, SOY LECITHIN, SALT, NATURAL VANILLA FLAVOR), SEMISWEET CHOCOLATE (SUGAR, CHOCOLATE LIQUOR, COCOA BUTTER, BUTTERFAT, SOY LECITHIN, VANILLA POWDER), VEGETABLE,OILS (FROM SHEA AND PALM), SUGAR, DRY CREAM, CHOCOLATE LIQUOR, BUTTERFAT, NONFAT DRY MILK, CONTAINS LESS THAN 2% OF HAZELNUTS, DRY BUTTERMILK, LACTOSE, COCOA BUTTER, SOY LECITHIN, DRY WHOLE MILK, ALMONDS, NATURAL FLAVORS, VANILLA POWDER, SALT.",
                "nutrition_generation_time": null
            }
        },
        "nutrition_summary": {
            "macro_nutrients": {
                "Fat": {
                    "unit": "g",
                    "amount": 75.0
                },
                "Carbohydrate": {
                    "unit": "g",
                    "amount": 106.2
                },
                "calories": {
                    "unit": "kcal",
                    "amount": 1188.0
                },
                "Protein": {
                    "unit": "g",
                    "amount": 12.5
                }
            },
            "micro_nutrients": {
                "Total Sugars": {
                    "unit": "g",
                    "amount": 87.6
                },
                "Fiber, total dietary": {
                    "unit": "g",
                    "amount": 6.2
                },
                "Calcium, Ca": {
                    "unit": "mg",
                    "amount": 376.0
                },
                "Iron, Fe": {
                    "unit": "mg",
                    "amount": 6.24
                },
                "Potassium, K": {
                    "unit": "mg",
                    "amount": 762.0
                },
                "Sodium, Na": {
                    "unit": "mg",
                    "amount": 156.0
                },
                "Vitamin D (D2 + D3), International Units": {
                    "unit": "IU",
                    "amount": 0.0
                },
                "Sugars, added": {
                    "unit": "g",
                    "amount": 75.0
                },
                "Cholesterol": {
                    "unit": "mg",
                    "amount": 62.0
                },
                "Fatty acids, total trans": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Fatty acids, total saturated": {
                    "unit": "g",
                    "amount": 43.8
                }
            }
        }
    },
    "image_processing_time": 8.645492200999797,
    "search_time": 0.5553526900002907,
    "summary_time": 0.0003830639998341212
},
{
    "summary": {
        "identified_foods": [
            {
                "food_name": "buffalo chicken wings",
                "portion_type": "piece",
                "portion_quantity": 6,
                "gram_weight": 360,
                "usda_food_name": "Chicken, wing, meat and skin, cooked, fried",
                "ingredients": [
                    {
                        "ingredient_name": "chicken wing",
                        "portion_type": "piece",
                        "portion_quantity": 6,
                        "gram_weight": 360,
                        "usda_food_name": "Chicken, wing, meat and skin, cooked, fried, batter"
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "fried chicken drumsticks",
                        "portion_quantity": 5,
                        "portion_type": "piece",
                        "gram_weight": 350,
                        "usda_food_name": "Chicken, fried, batter, and breading",
                        "ingredients": [
                            {
                                "ingredient_name": "Chicken drumsticks",
                                "portion_type": "piece",
                                "portion_quantity": 5,
                                "gram_weight": 300,
                                "usda_food_name": "Chicken, drumstick, meat and skin, raw"
                            },
                            {
                                "ingredient_name": "Breading",
                                "portion_type": "gram",
                                "portion_quantity": 50,
                                "gram_weight": 50,
                                "usda_food_name": "Breading, dry mix"
                            },
                            {
                                "ingredient_name": "Oil",
                                "portion_type": "tablespoon",
                                "portion_quantity": 2,
                                "gram_weight": 27,
                                "usda_food_name": "Oil, vegetable"
                            }
                        ]
                    },
                    {
                        "food_name": "buffalo cauliflower wings",
                        "portion_quantity": 6,
                        "portion_type": "piece",
                        "gram_weight": 240,
                        "ingredients": [
                            {
                                "ingredient_name": "Cauliflower florets",
                                "portion_type": "piece",
                                "portion_quantity": 6,
                                "gram_weight": 180
                            },
                            {
                                "ingredient_name": "Buffalo sauce",
                                "portion_type": "tablespoon",
                                "portion_quantity": 3,
                                "gram_weight": 60
                            }
                        ]
                    },
                    {
                        "food_name": "bbq chicken wings",
                        "portion_quantity": 5,
                        "portion_type": "piece",
                        "gram_weight": 320,
                        "usda_food_name": "Chicken, wing, meat and skin, cooked, roasted",
                        "ingredients": [
                            {
                                "ingredient_name": "Chicken wings",
                                "portion_type": "piece",
                                "portion_quantity": 5,
                                "gram_weight": 300,
                                "usda_food_name": "Chicken, wing, meat and skin, cooked, roasted"
                            },
                            {
                                "ingredient_name": "BBQ sauce",
                                "portion_type": "tablespoon",
                                "portion_quantity": 2,
                                "gram_weight": 20
                            }
                        ]
                    },
                    {
                        "food_name": "teriyaki chicken wings",
                        "portion_quantity": 5,
                        "portion_type": "piece",
                        "gram_weight": 320,
                        "ingredients": [
                            {
                                "ingredient_name": "Chicken wings",
                                "portion_type": "piece",
                                "portion_quantity": 5,
                                "gram_weight": 300
                            },
                            {
                                "ingredient_name": "Teriyaki sauce",
                                "portion_type": "tablespoon",
                                "portion_quantity": 2,
                                "gram_weight": 20
                            }
                        ]
                    },
                    {
                        "food_name": "spicy fried chicken wings",
                        "portion_quantity": 5,
                        "portion_type": "piece",
                        "gram_weight": 350,
                        "ingredients": [
                            {
                                "ingredient_name": "Chicken wings",
                                "portion_type": "piece",
                                "portion_quantity": 5,
                                "gram_weight": 300
                            },
                            {
                                "ingredient_name": "Spicy breading",
                                "portion_type": "gram",
                                "portion_quantity": 50,
                                "gram_weight": 50
                            }
                        ]
                    }
                ]
            },
            {
                "food_name": "celery sticks",
                "portion_type": "piece",
                "portion_quantity": 3,
                "gram_weight": 45,
                "usda_food_name": "Celery, raw",
                "ingredients": [],
                "alternatives": [
                    {
                        "food_name": "cucumber sticks",
                        "portion_quantity": 3,
                        "portion_type": "piece",
                        "gram_weight": 90,
                        "usda_food_name": "Cucumber, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "Cucumber",
                                "portion_type": "piece",
                                "portion_quantity": 3,
                                "gram_weight": 90,
                                "usda_food_name": "Cucumber, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "green bell pepper strips",
                        "portion_quantity": 3,
                        "portion_type": "piece",
                        "gram_weight": 85,
                        "usda_food_name": "Peppers, sweet, green, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "Green bell pepper",
                                "portion_type": "piece",
                                "portion_quantity": 3,
                                "gram_weight": 85,
                                "usda_food_name": "Peppers, sweet, green, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "jicama sticks",
                        "portion_quantity": 3,
                        "portion_type": "piece",
                        "gram_weight": 100,
                        "usda_food_name": "Jicama, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "Jicama",
                                "portion_type": "piece",
                                "portion_quantity": 3,
                                "gram_weight": 100,
                                "usda_food_name": "Jicama, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "carrot sticks",
                        "portion_quantity": 3,
                        "portion_type": "piece",
                        "gram_weight": 90,
                        "usda_food_name": "Carrots, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "Carrot",
                                "portion_type": "piece",
                                "portion_quantity": 3,
                                "gram_weight": 90,
                                "usda_food_name": "Carrots, raw"
                            }
                        ]
                    },
                    {
                        "food_name": "zucchini sticks",
                        "portion_quantity": 3,
                        "portion_type": "piece",
                        "gram_weight": 90,
                        "usda_food_name": "Zucchini, raw",
                        "ingredients": [
                            {
                                "ingredient_name": "Zucchini",
                                "portion_type": "piece",
                                "portion_quantity": 3,
                                "gram_weight": 90,
                                "usda_food_name": "Zucchini, raw"
                            }
                        ]
                    }
                ]
            },
            {
                "food_name": "ranch dressing",
                "portion_type": "ounce",
                "portion_quantity": 2,
                "gram_weight": 56,
                "usda_food_name": "Salad dressing, ranch",
                "ingredients": [
                    {
                        "ingredient_name": "mayonnaise",
                        "portion_type": "cup",
                        "portion_quantity": 0.25,
                        "gram_weight": 60,
                        "usda_food_name": "Mayonnaise"
                    },
                    {
                        "ingredient_name": "buttermilk",
                        "portion_type": "tablespoon",
                        "portion_quantity": 2,
                        "gram_weight": 30,
                        "usda_food_name": "Buttermilk"
                    },
                    {
                        "ingredient_name": "dill",
                        "portion_type": "teaspoon",
                        "portion_quantity": 0.5,
                        "gram_weight": 1,
                        "usda_food_name": "Dill, fresh"
                    },
                    {
                        "ingredient_name": "chives",
                        "portion_type": "teaspoon",
                        "portion_quantity": 0.5,
                        "gram_weight": 1,
                        "usda_food_name": "Chives, fresh"
                    },
                    {
                        "ingredient_name": "garlic",
                        "portion_type": "clove",
                        "portion_quantity": 1,
                        "gram_weight": 3,
                        "usda_food_name": "Garlic, raw"
                    },
                    {
                        "ingredient_name": "onion powder",
                        "portion_type": "teaspoon",
                        "portion_quantity": 0.25,
                        "gram_weight": 0.7
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "blue cheese dressing",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 30,
                        "usda_food_name": "Dressing, blue cheese, reduced fat",
                        "ingredients": [
                            {
                                "ingredient_name": "Mayonnaise",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 15,
                                "usda_food_name": "Mayonnaise"
                            },
                            {
                                "ingredient_name": "Blue cheese",
                                "portion_type": "tablespoon",
                                "portion_quantity": 0.5,
                                "gram_weight": 7.5,
                                "usda_food_name": "Cheese, blue"
                            },
                            {
                                "ingredient_name": "Buttermilk",
                                "portion_type": "tablespoon",
                                "portion_quantity": 0.5,
                                "gram_weight": 7.5,
                                "usda_food_name": "Buttermilk"
                            }
                        ]
                    },
                    {
                        "food_name": "caesar dressing",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 30,
                        "usda_food_name": "Dressing, caesar, commercial",
                        "ingredients": [
                            {
                                "ingredient_name": "Mayonnaise",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 15,
                                "usda_food_name": "Mayonnaise"
                            },
                            {
                                "ingredient_name": "Parmesan cheese",
                                "portion_type": "tablespoon",
                                "portion_quantity": 0.5,
                                "gram_weight": 7.5,
                                "usda_food_name": "Cheese, parmesan"
                            },
                            {
                                "ingredient_name": "Lemon juice",
                                "portion_type": "tablespoon",
                                "portion_quantity": 0.5,
                                "gram_weight": 7.5,
                                "usda_food_name": "Lemon juice"
                            }
                        ]
                    },
                    {
                        "food_name": "italian dressing",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 30,
                        "usda_food_name": "Dressing, italian, commercial",
                        "ingredients": [
                            {
                                "ingredient_name": "Olive oil",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 15,
                                "usda_food_name": "Oil, olive"
                            },
                            {
                                "ingredient_name": "Vinegar",
                                "portion_type": "tablespoon",
                                "portion_quantity": 0.5,
                                "gram_weight": 7.5,
                                "usda_food_name": "Vinegar, white"
                            },
                            {
                                "ingredient_name": "Herbs",
                                "portion_type": "tablespoon",
                                "portion_quantity": 0.5,
                                "gram_weight": 7.5
                            }
                        ]
                    },
                    {
                        "food_name": "thousand island dressing",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 30,
                        "usda_food_name": "Dressing, thousand island, commercial",
                        "ingredients": [
                            {
                                "ingredient_name": "Mayonnaise",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 15,
                                "usda_food_name": "Mayonnaise"
                            },
                            {
                                "ingredient_name": "Ketchup",
                                "portion_type": "tablespoon",
                                "portion_quantity": 0.5,
                                "gram_weight": 7.5,
                                "usda_food_name": "Ketchup"
                            },
                            {
                                "ingredient_name": "Pickle relish",
                                "portion_type": "tablespoon",
                                "portion_quantity": 0.5,
                                "gram_weight": 7.5
                            }
                        ]
                    },
                    {
                        "food_name": "creamy garlic dressing",
                        "portion_quantity": 2,
                        "portion_type": "tablespoon",
                        "gram_weight": 30,
                        "ingredients": [
                            {
                                "ingredient_name": "Mayonnaise",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 15
                            },
                            {
                                "ingredient_name": "Garlic",
                                "portion_type": "teaspoon",
                                "portion_quantity": 1,
                                "gram_weight": 5
                            },
                            {
                                "ingredient_name": "Sour cream",
                                "portion_type": "tablespoon",
                                "portion_quantity": 1,
                                "gram_weight": 15
                            }
                        ]
                    }
                ]
            }
        ],
        "matched_entries": {
            "ranch dressing": {
                "db_matched_item": "RANCH DRESSING, RANCH",
                "database": "branded",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 26.152,
                        "per_100_gram": 46.7
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 3.7352,
                        "per_100_gram": 6.67
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 261.52,
                        "per_100_gram": 467.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 1.8648,
                        "per_100_gram": 3.33
                    }
                },
                "micro_nutrients": {
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 1.8648,
                        "per_100_gram": 3.33
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 485.52,
                        "per_100_gram": 867.0
                    },
                    "Vitamin C, total ascorbic acid": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 18.48,
                        "per_100_gram": 33.0
                    },
                    "Fatty acids, total trans": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 4.6648,
                        "per_100_gram": 8.33
                    },
                    "Vitamin A": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    }
                },
                "ingredients": "VEGETABLE OIL (SOYBEAN AND/OR CANOLA), WATER, EGG YOLK, SUGAR, SALT, BUTTERMILK, DISTILLED VINEGAR, CONTAINS LESS THAN 1% OF DRIED GARLIC, DRIED ONION, PHOSPHORIC ACID, MONOSODIUM GLUTAMATE, XANTHAN GUM, MODIFIED FOOD STARCH, NATURAL AND ARTIFICIAL FLAVORS, SPICE, POTASSIUM SORBATE AND CALCIUM DISODIUM EDTA (AS PRESERVATIVES), DISODIUM PHOSPHATE, DISODIUM INOSINATE AND DISODIUM GUANYLATE.",
                "nutrition_generation_time": null
            },
            "celery sticks": {
                "db_matched_item": "Celery, raw",
                "database": "foundation",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 0.072,
                        "per_100_gram": 0.16
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 1.494,
                        "per_100_gram": 3.32
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 0.2205,
                        "per_100_gram": 0.49
                    }
                },
                "micro_nutrients": {
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Magnesium, Mg": {
                        "unit": "mg",
                        "amount": 4.905,
                        "per_100_gram": 10.9
                    },
                    "Phosphorus, P": {
                        "unit": "mg",
                        "amount": 9.72,
                        "per_100_gram": 21.6
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 119.25,
                        "per_100_gram": 265.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 43.74,
                        "per_100_gram": 97.2
                    },
                    "Zinc, Zn": {
                        "unit": "mg",
                        "amount": 0.0405,
                        "per_100_gram": 0.09
                    },
                    "Nitrogen": {
                        "unit": "g",
                        "amount": 0.036,
                        "per_100_gram": 0.08
                    },
                    "Copper, Cu": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Manganese, Mn": {
                        "unit": "mg",
                        "amount": 0.036,
                        "per_100_gram": 0.08
                    },
                    "Molybdenum, Mo": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Ash": {
                        "unit": "g",
                        "amount": 0.3735,
                        "per_100_gram": 0.83
                    },
                    "Selenium, Se": {
                        "unit": "µg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin B-6": {
                        "unit": "mg",
                        "amount": 0.0225,
                        "per_100_gram": 0.05
                    },
                    "Water": {
                        "unit": "g",
                        "amount": 42.84,
                        "per_100_gram": 95.2
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 20.835,
                        "per_100_gram": 46.3
                    },
                    "Energy (Atwater General Factors)": {
                        "unit": "kcal",
                        "amount": 7.515,
                        "per_100_gram": 16.7
                    },
                    "Energy (Atwater Specific Factors)": {
                        "unit": "kcal",
                        "amount": 6.66,
                        "per_100_gram": 14.8
                    }
                },
                "ingredients": "",
                "nutrition_generation_time": null
            },
            "buffalo chicken wings": {
                "db_matched_item": "Chicken, wing, meat and skin, raw",
                "database": "foundation",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 38.16,
                        "per_100_gram": 10.6
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": -1.656,
                        "per_100_gram": -0.46
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 66.24,
                        "per_100_gram": 18.4
                    }
                },
                "micro_nutrients": {
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 1.836,
                        "per_100_gram": 0.51
                    },
                    "Magnesium, Mg": {
                        "unit": "mg",
                        "amount": 59.4,
                        "per_100_gram": 16.5
                    },
                    "Phosphorus, P": {
                        "unit": "mg",
                        "amount": 478.8,
                        "per_100_gram": 133.0
                    },
                    "Potassium, K": {
                        "unit": "mg",
                        "amount": 698.4,
                        "per_100_gram": 194.0
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 356.04,
                        "per_100_gram": 98.9
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 302.76,
                        "per_100_gram": 84.1
                    },
                    "Zinc, Zn": {
                        "unit": "mg",
                        "amount": 4.248,
                        "per_100_gram": 1.18
                    },
                    "Copper, Cu": {
                        "unit": "mg",
                        "amount": 0.036,
                        "per_100_gram": 0.01
                    },
                    "Nitrogen": {
                        "unit": "g",
                        "amount": 10.584,
                        "per_100_gram": 2.94
                    },
                    "Manganese, Mn": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Ash": {
                        "unit": "g",
                        "amount": 2.7,
                        "per_100_gram": 0.75
                    },
                    "Water": {
                        "unit": "g",
                        "amount": 254.52,
                        "per_100_gram": 70.7
                    },
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 48.96,
                        "per_100_gram": 13.6
                    },
                    "Energy (Atwater General Factors)": {
                        "unit": "kcal",
                        "amount": 604.8,
                        "per_100_gram": 168.0
                    },
                    "Energy (Atwater Specific Factors)": {
                        "unit": "kcal",
                        "amount": 622.8,
                        "per_100_gram": 173.0
                    }
                },
                "ingredients": "",
                "nutrition_generation_time": null
            }
        },
        "nutrition_summary": {
            "macro_nutrients": {
                "Fat": {
                    "unit": "g",
                    "amount": 64.384
                },
                "Carbohydrate": {
                    "unit": "g",
                    "amount": 3.5732
                },
                "calories": {
                    "unit": "kcal",
                    "amount": 261.52
                },
                "Protein": {
                    "unit": "g",
                    "amount": 68.3253
                }
            },
            "micro_nutrients": {
                "Total Sugars": {
                    "unit": "g",
                    "amount": 1.8648
                },
                "Fiber, total dietary": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Calcium, Ca": {
                    "unit": "mg",
                    "amount": 69.795
                },
                "Iron, Fe": {
                    "unit": "mg",
                    "amount": 1.836
                },
                "Sodium, Na": {
                    "unit": "mg",
                    "amount": 832.02
                },
                "Vitamin C, total ascorbic acid": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Cholesterol": {
                    "unit": "mg",
                    "amount": 374.52
                },
                "Fatty acids, total trans": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Fatty acids, total saturated": {
                    "unit": "g",
                    "amount": 4.6648
                },
                "Vitamin A": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Magnesium, Mg": {
                    "unit": "mg",
                    "amount": 64.305
                },
                "Phosphorus, P": {
                    "unit": "mg",
                    "amount": 488.52
                },
                "Potassium, K": {
                    "unit": "mg",
                    "amount": 817.65
                },
                "Zinc, Zn": {
                    "unit": "mg",
                    "amount": 4.2885
                },
                "Nitrogen": {
                    "unit": "g",
                    "amount": 10.62
                },
                "Copper, Cu": {
                    "unit": "mg",
                    "amount": 0.036
                },
                "Manganese, Mn": {
                    "unit": "mg",
                    "amount": 0.036
                },
                "Molybdenum, Mo": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Ash": {
                    "unit": "g",
                    "amount": 3.0735
                },
                "Selenium, Se": {
                    "unit": "µg",
                    "amount": 0.0
                },
                "Vitamin B-6": {
                    "unit": "mg",
                    "amount": 0.0225
                },
                "Water": {
                    "unit": "g",
                    "amount": 297.36
                },
                "Energy (Atwater General Factors)": {
                    "unit": "kcal",
                    "amount": 7.515
                },
                "Energy (Atwater Specific Factors)": {
                    "unit": "kcal",
                    "amount": 6.66
                }
            }
        }
    },
    "image_processing_time": 29.312826724000843,
    "search_time": 1.408458222000263,
    "summary_time": 0.0009578310000506463
},
{
    "summary": {
        "identified_foods": [
            {
                "food_name": "macarons",
                "portion_type": "piece",
                "portion_quantity": 1,
                "gram_weight": 15,
                "ingredients": [
                    {
                        "ingredient_name": "almond flour",
                        "portion_type": "gram",
                        "portion_quantity": 10,
                        "gram_weight": 10
                    },
                    {
                        "ingredient_name": "egg white",
                        "portion_type": "gram",
                        "portion_quantity": 5,
                        "gram_weight": 5
                    },
                    {
                        "ingredient_name": "sugar",
                        "portion_type": "gram",
                        "portion_quantity": 5,
                        "gram_weight": 5
                    },
                    {
                        "ingredient_name": "buttercream",
                        "portion_type": "gram",
                        "portion_quantity": 5,
                        "gram_weight": 5
                    }
                ],
                "alternatives": [
                    {
                        "food_name": "Whoopie pies",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 70,
                        "usda_food_name": "Whoopie pie",
                        "ingredients": [
                            {
                                "ingredient_name": "Flour",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20
                            },
                            {
                                "ingredient_name": "Sugar",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15
                            },
                            {
                                "ingredient_name": "Egg",
                                "portion_type": "piece",
                                "portion_quantity": 0.5,
                                "gram_weight": 25
                            },
                            {
                                "ingredient_name": "Buttercream filling",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            }
                        ]
                    },
                    {
                        "food_name": "Mini sandwich cookies",
                        "portion_quantity": 2,
                        "portion_type": "piece",
                        "gram_weight": 30,
                        "usda_food_name": "Sandwich cookie",
                        "ingredients": [
                            {
                                "ingredient_name": "Flour",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            },
                            {
                                "ingredient_name": "Sugar",
                                "portion_type": "gram",
                                "portion_quantity": 8,
                                "gram_weight": 8
                            },
                            {
                                "ingredient_name": "Chocolate filling",
                                "portion_type": "gram",
                                "portion_quantity": 12,
                                "gram_weight": 12
                            }
                        ]
                    },
                    {
                        "food_name": "Almond cookies",
                        "portion_quantity": 3,
                        "portion_type": "piece",
                        "gram_weight": 45,
                        "usda_food_name": "Almond cookie",
                        "ingredients": [
                            {
                                "ingredient_name": "Almond flour",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15
                            },
                            {
                                "ingredient_name": "Sugar",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            },
                            {
                                "ingredient_name": "Egg white",
                                "portion_type": "gram",
                                "portion_quantity": 5,
                                "gram_weight": 5
                            }
                        ]
                    },
                    {
                        "food_name": "French butter cookies",
                        "portion_quantity": 4,
                        "portion_type": "piece",
                        "gram_weight": 60,
                        "usda_food_name": "Butter cookie",
                        "ingredients": [
                            {
                                "ingredient_name": "Flour",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20
                            },
                            {
                                "ingredient_name": "Butter",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15
                            },
                            {
                                "ingredient_name": "Sugar",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15
                            }
                        ]
                    },
                    {
                        "food_name": "Mini cupcakes",
                        "portion_quantity": 1,
                        "portion_type": "piece",
                        "gram_weight": 50,
                        "usda_food_name": "Cupcake",
                        "ingredients": [
                            {
                                "ingredient_name": "Flour",
                                "portion_type": "gram",
                                "portion_quantity": 20,
                                "gram_weight": 20
                            },
                            {
                                "ingredient_name": "Sugar",
                                "portion_type": "gram",
                                "portion_quantity": 15,
                                "gram_weight": 15
                            },
                            {
                                "ingredient_name": "Egg",
                                "portion_type": "piece",
                                "portion_quantity": 0.5,
                                "gram_weight": 25
                            },
                            {
                                "ingredient_name": "Buttercream frosting",
                                "portion_type": "gram",
                                "portion_quantity": 10,
                                "gram_weight": 10
                            }
                        ]
                    }
                ]
            }
        ],
        "matched_entries": {
            "macarons": {
                "db_matched_item": "FRENCH MACARONS",
                "database": "branded",
                "macro_nutrients": {
                    "Fat": {
                        "unit": "g",
                        "amount": 3.33,
                        "per_100_gram": 22.2
                    },
                    "Carbohydrate": {
                        "unit": "g",
                        "amount": 8.34,
                        "per_100_gram": 55.6
                    },
                    "calories": {
                        "unit": "kcal",
                        "amount": 66.6,
                        "per_100_gram": 444.0
                    },
                    "Protein": {
                        "unit": "g",
                        "amount": 1.2495,
                        "per_100_gram": 8.33
                    }
                },
                "micro_nutrients": {
                    "Calcium, Ca": {
                        "unit": "mg",
                        "amount": 8.4,
                        "per_100_gram": 56.0
                    },
                    "Iron, Fe": {
                        "unit": "mg",
                        "amount": 0.15,
                        "per_100_gram": 1.0
                    },
                    "Vitamin A, IU": {
                        "unit": "IU",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Vitamin C, total ascorbic acid": {
                        "unit": "mg",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Total Sugars": {
                        "unit": "g",
                        "amount": 7.5,
                        "per_100_gram": 50.0
                    },
                    "Sodium, Na": {
                        "unit": "mg",
                        "amount": 8.4,
                        "per_100_gram": 56.0
                    },
                    "Cholesterol": {
                        "unit": "mg",
                        "amount": 4.2,
                        "per_100_gram": 28.0
                    },
                    "Fatty acids, total trans": {
                        "unit": "g",
                        "amount": 0.0,
                        "per_100_gram": 0.0
                    },
                    "Fatty acids, total saturated": {
                        "unit": "g",
                        "amount": 1.041,
                        "per_100_gram": 6.94
                    },
                    "Fiber, total dietary": {
                        "unit": "g",
                        "amount": 0.42,
                        "per_100_gram": 2.8
                    }
                },
                "ingredients": "POWDERED SUGAR (SUGAR, CORN STARCH), ALMOND FLOUR, EGG WHITES, BUTTER, CREAM (CREAM, VEGETABLE OIL (COCONUT), CARRAGEENAN, GELLAN GUM), STRAWBERRY FILLING (STRAWBERRY PUREE [STRAWBERRIES, GLUCOSE SYRUP], SUGAR, PECTIN, CITRIC ACID, NATURAL FLAVOR), FILLING BASE (GLUCOSE SYRUP, SUGAR, WATER, MILK, BUTTER, EGG YOLKS, MONO- AND DIGLYCERIDES, SODIUM ALGINATE), CARAMEL FILLING (GLUCOSE SYRUP, MILK JAM [MILK, SUGAR, WATER, SALT, CITRIC ACID]), MILK CHOCOLATE (SUGAR, MILK, COCOA BUTTER, COCOA BEAN, SOY LECITHIN), WHEAT FLOUR, EGG WHITE, ROASTED PISTACHIO POWDER, COCOA, CARAMEL (GLUCOSE SYRUP, WATER, SUGAR), PISTACHIO PASTE BLEND (SUGAR, SUNFLOWER OIL, ALMOND PASTE, PISTACHIO PASTE, NATURAL FLAVOR, VEGETABLE JUICE FLAVOR, TURMERIC COLOR), BARLEY FLOUR, WATER, NATURAL VANILLA FLAVOR, NATURAL PEPPERMINT FLAVOR, CINNAMON, GINGER, CLOVE, NUTMEG, VEGETABLE JUICE COLOR, TURMERIC COLOR, COCHINEAL EXTRACT COLOR, SODIUM COPPER CHLOROPHYLLIN COLOR, BLUE 2, BETA-CAROTENE COLOR, BEET POWDER COLOR.",
                "nutrition_generation_time": null
            }
        },
        "nutrition_summary": {
            "macro_nutrients": {
                "Fat": {
                    "unit": "g",
                    "amount": 3.33
                },
                "Carbohydrate": {
                    "unit": "g",
                    "amount": 8.34
                },
                "calories": {
                    "unit": "kcal",
                    "amount": 66.6
                },
                "Protein": {
                    "unit": "g",
                    "amount": 1.2495
                }
            },
            "micro_nutrients": {
                "Calcium, Ca": {
                    "unit": "mg",
                    "amount": 8.4
                },
                "Iron, Fe": {
                    "unit": "mg",
                    "amount": 0.15
                },
                "Vitamin A, IU": {
                    "unit": "IU",
                    "amount": 0.0
                },
                "Vitamin C, total ascorbic acid": {
                    "unit": "mg",
                    "amount": 0.0
                },
                "Total Sugars": {
                    "unit": "g",
                    "amount": 7.5
                },
                "Sodium, Na": {
                    "unit": "mg",
                    "amount": 8.4
                },
                "Cholesterol": {
                    "unit": "mg",
                    "amount": 4.2
                },
                "Fatty acids, total trans": {
                    "unit": "g",
                    "amount": 0.0
                },
                "Fatty acids, total saturated": {
                    "unit": "g",
                    "amount": 1.041
                },
                "Fiber, total dietary": {
                    "unit": "g",
                    "amount": 0.42
                }
            }
        }
    },
    "image_processing_time": 12.064425747999849,
    "search_time": 1.491572057000667,
    "summary_time": 0.0003649629998108139
}
];


// const imagePaths = [
//   "Images/8.jpg",
//   "Images/9.jpg",
//   "Images/80.jpg",
//   "Images/81.jpg",
//   "Images/82.jpg",
//   "Images/85.jpg",
//   "Images/86.jpg",
//   "Images/87.jpg",
//   "Images/88.jpg",
//   "Images/90.jpg",
//   "Images/93.jpg",
//   "Images/94.jpg",
//   "Images/95.jpg",
//   "Images/96.jpg",
//   "Images/97.jpg",
//   "Images/472.jpg",
// ];

// 🔥 Map directly into the shape we need
// const dataList = allRawData.map(raw => ({
//   identified_foods: raw.summary.identified_foods,
//   matched_entries: raw.summary.matched_entries,
//   nutrition_summary: raw.summary.nutrition_summary
// }));

// // ✅ One image per result

// // ---------------- Rendering Functions ---------------- //

// function createAccordionItem(index, foods, matchMap, imagePath, nutrition) {
//   const wrapper = document.createElement('div');
//   wrapper.className = 'accordion-item';

//   const header = document.createElement('div');
//   header.className = 'accordion-header';
//   header.innerText = `Result #${index + 1}`;
//   header.onclick = () => {
//     content.classList.toggle('active');
//   };

//   const content = document.createElement('div');
//   content.className = 'accordion-content';

//   foods.forEach(food => {
//     const match = matchMap[food.food_name];
//     const card = createFoodCard(food, match, imagePath);
//     content.appendChild(card);
//   });

//   // Overall Nutrition card
//   const nutritionCard = createNutritionCard(nutrition);
//   content.appendChild(nutritionCard);

//   wrapper.appendChild(header);
//   wrapper.appendChild(content);

//   return wrapper;
// }

// function createFoodCard(food, match, imagePath) {
//   const container = document.createElement('div');
//   container.className = 'food-card';

//   const macros = ['protein', 'carbohydrate', 'fat', 'calories'];

//   const foodHTML = `
//     <div class="food-details">
//       <div class="food-name">${food.food_name}</div>
//       <p><strong>Portion:</strong> ${food.portion_quantity} ${food.portion_type} (${food.gram_weight}g)</p>

//       <div class="section-title">Ingredients:</div>
//       <ul>
//         ${(food.ingredients || []).map(i => `
//           <li>${i.ingredient_name}: ${i.portion_quantity}${i.portion_type} (${i.gram_weight}g)</li>
//         `).join('')}
//       </ul>

//       <div class="section-title">Macros:</div>
//       ${
//         !match
//           ? `<p style="color:red;">No match found.</p>`
//           : `
//             <p><strong>DB Match:</strong> ${match.db_matched_item} (${match.database})</p>
//             <ul>
//               ${macros.map(key => {
//                 const nutrients = match.macro_nutrients || {};
//                 const macro = Object.entries(nutrients).find(([k]) => k.toLowerCase() === key);
//                 if (!macro) return `<li>${key}: N/A</li>`;
//                 const m = macro[1];
//                 return `<li>${key}: ${m.total_amount ?? m.amount ?? 'N/A'} ${m.unit || ''} 
//                   ${m.per_100_gram ? `(per 100g: ${m.per_100_gram})` : ''}</li>`;
//               }).join('')}
//             </ul>
//           `
//       }

//       <div class="section-title">Alternatives:</div>
//       <ul>
//         ${(food.alternatives || []).map(alt => `
//           <li>
//             <strong>${alt.food_name}</strong> 
//             (${alt.portion_quantity} ${alt.portion_type}, ${alt.gram_weight}g)
//             ${alt.usda_food_name ? `<br/><em>${alt.usda_food_name}</em>` : ""}
//             <ul>
//               ${(alt.ingredients || []).map(i => `
//                 <li>${i.ingredient_name}: ${i.portion_quantity}${i.portion_type} (${i.gram_weight}g)
//                 ${i.usda_food_name ? `<em> [${i.usda_food_name}]</em>` : ""}</li>
//               `).join('')}
//             </ul>
//           </li>
//         `).join('')}
//       </ul>
//     </div>

//     <div class="food-image">
//       <img src="${imagePath || 'Images/default.jpg'}" alt="${food.food_name}" />
//     </div>
//   `;

//   container.innerHTML = foodHTML;
//   return container;
// }

// function createNutritionCard(nutrition) {
//   const container = document.createElement('div');
//   container.className = 'nutrition-card';

//   const macros = ['protein', 'carbohydrate', 'fat', 'calories'];

//   const foodHTML = `
//     <div class="food-details">
//       <div class="food-name">Overall Nutrition</div>
//       <ul>
//         ${macros.map(key => {
//           const nutrients = nutrition.macro_nutrients || {};
//           const macro = Object.entries(nutrients).find(([k]) => k.toLowerCase() === key);
//           if (!macro) return `<li>${key}: N/A</li>`;
//           const m = macro[1];
//           return `<li>${key}: ${m.amount ?? m.total_amount ?? 'N/A'} ${m.unit || ''}</li>`;
//         }).join('')}
//       </ul>
//     </div>
//   `;

//   container.innerHTML = foodHTML;
//   return container;
// }

// // ---------------- Render All ---------------- //

// const app = document.getElementById('app');

// dataList.forEach((data, index) => {
//   const foods = data.identified_foods || [];
//   const matchMap = data.matched_entries || {};
//   const imagePath = imagePaths[index] || 'Images/default.jpg';
//   const nutrition = data.nutrition_summary || {};

//   const accordion = createAccordionItem(index, foods, matchMap, imagePath, nutrition);
//   app.appendChild(accordion);
// });

const imagePaths = [
  "Images/8.jpg",
  "Images/9.jpg",
  "Images/80.jpg",
  "Images/81.jpg",
  "Images/82.jpg",
  "Images/85.jpg",
  "Images/86.jpg",
  "Images/87.jpg",
  "Images/88.jpg",
  "Images/90.jpg",
  "Images/93.jpg",
  "Images/94.jpg",
  "Images/95.jpg",
  "Images/96.jpg",
  "Images/97.jpg",
  "Images/472.jpg",
];

// 🔥 Map directly into the shape we need
const dataList = allRawData.map(raw => ({
  identified_foods: raw.summary.identified_foods,
  matched_entries: raw.summary.matched_entries,
  nutrition_summary: raw.summary.nutrition_summary
}));

// ---------------- Rendering Functions ---------------- //

function createAccordionItem(index, foods, matchMap, imagePath, nutrition) {
  const wrapper = document.createElement('div');
  wrapper.className = 'accordion-item';

  // Extract filename from image path
  const fileName = imagePath.split('/').pop(); // e.g., '8.jpg'

  const header = document.createElement('div');
  header.className = 'accordion-header';
  header.innerText = fileName; // Use image name instead of Result #
  header.onclick = () => {
    content.classList.toggle('active');
  };

  const content = document.createElement('div');
  content.className = 'accordion-content';

  foods.forEach(food => {
    const match = matchMap[food.food_name];
    const card = createFoodCard(food, match, imagePath);
    content.appendChild(card);
  });

  // Overall Nutrition card
  const nutritionCard = createNutritionCard(nutrition);
  content.appendChild(nutritionCard);

  wrapper.appendChild(header);
  wrapper.appendChild(content);

  return wrapper;
}

function createFoodCard(food, match, imagePath) {
  const container = document.createElement('div');
  container.className = 'food-card';

  const macros = ['protein', 'carbohydrate', 'fat', 'calories'];

  const foodHTML = `
    <div class="food-details">
      <div class="food-name">${food.food_name}</div>
      <p><strong>Portion:</strong> ${food.portion_quantity} ${food.portion_type} (${food.gram_weight}g)</p>

      <div class="section-title">Ingredients:</div>
      <ul>
        ${(food.ingredients || []).map(i => `
          <li>${i.ingredient_name}: ${i.portion_quantity}${i.portion_type} (${i.gram_weight}g)</li>
        `).join('')}
      </ul>

      <div class="section-title">Macros:</div>
      ${
        !match
          ? `<p style="color:red;">No match found.</p>`
          : `
            <p><strong>DB Match:</strong> ${match.db_matched_item} (${match.database})</p>
            <ul>
              ${macros.map(key => {
                const nutrients = match.macro_nutrients || {};
                const macro = Object.entries(nutrients).find(([k]) => k.toLowerCase() === key);
                if (!macro) return `<li>${key}: N/A</li>`;
                const m = macro[1];
                return `<li>${key}: ${m.total_amount ?? m.amount ?? 'N/A'} ${m.unit || ''} 
                  ${m.per_100_gram ? `(per 100g: ${m.per_100_gram})` : ''}</li>`;
              }).join('')}
            </ul>
          `
      }

      <div class="section-title">Alternatives:</div>
      <ul>
        ${(food.alternatives || []).map(alt => `
          <li>
            <strong>${alt.food_name}</strong> 
            (${alt.portion_quantity} ${alt.portion_type}, ${alt.gram_weight}g)
            ${alt.usda_food_name ? `<br/><em>${alt.usda_food_name}</em>` : ""}
            <ul>
              ${(alt.ingredients || []).map(i => `
                <li>${i.ingredient_name}: ${i.portion_quantity}${i.portion_type} (${i.gram_weight}g)
                ${i.usda_food_name ? `<em> [${i.usda_food_name}]</em>` : ""}</li>
              `).join('')}
            </ul>
          </li>
        `).join('')}
      </ul>
    </div>

    <div class="food-image">
      <img src="${imagePath || 'Images/default.jpg'}" alt="${food.food_name}" />
    </div>
  `;

  container.innerHTML = foodHTML;
  return container;
}

function createNutritionCard(nutrition) {
  const container = document.createElement('div');
  container.className = 'nutrition-card';

  const macros = ['protein', 'carbohydrate', 'fat', 'calories'];

  const foodHTML = `
    <div class="food-details">
      <div class="food-name">Overall Nutrition</div>
      <ul>
        ${macros.map(key => {
          const nutrients = nutrition.macro_nutrients || {};
          const macro = Object.entries(nutrients).find(([k]) => k.toLowerCase() === key);
          if (!macro) return `<li>${key}: N/A</li>`;
          const m = macro[1];
          return `<li>${key}: ${m.amount ?? m.total_amount ?? 'N/A'} ${m.unit || ''}</li>`;
        }).join('')}
      </ul>
    </div>
  `;

  container.innerHTML = foodHTML;
  return container;
}

// ---------------- Render All ---------------- //

const app = document.getElementById('app');

dataList.forEach((data, index) => {
  const foods = data.identified_foods || [];
  const matchMap = data.matched_entries || {};
  const imagePath = imagePaths[index] || 'Images/default.jpg';
  const nutrition = data.nutrition_summary || {};

  const accordion = createAccordionItem(index, foods, matchMap, imagePath, nutrition);
  app.appendChild(accordion);
});
