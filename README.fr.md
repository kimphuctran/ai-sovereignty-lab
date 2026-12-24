# Laboratoire de souveraineté en IA

[English](README.md) · **Français** · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

**Qui peut changer de cap lorsqu’une IA laisse passer des demandes de prise en charge urgentes ?** Deux réseaux hospitaliers ont autant d’occasions d’apprendre. Faites varier la conservation des preuves, le partage des méthodes et la possibilité de contester une décision puis de la corriger.

[Simuler](https://kimphuctran.github.io/ai-sovereignty-lab/?lang=fr) · [Lire l’article](https://arxiv.org/abs/2606.00729)

[![Apprentissage coordonné au mois 18](assets/ai-sovereignty-lab.jpg)](https://kimphuctran.github.io/ai-sovereignty-lab/?lang=fr)

La courbe pleine indique les procédures réutilisables et les pointillés la référence. Déplacez le curseur du mois. Sur 100 incidents simulés, le réseau en détecte 94,3 et réussit 64,9 transitions sûres. L’avantage de 44,8 points de pourcentage cumule apprentissage, gouvernance et préparation de la solution de repli.

## Trois essais

1. **Conservation et partage seuls**, mois 18. Chaque réseau part de quatre procédures, reçoit quatre occasions par mois et perd 5 % de sa capacité mensuelle. Porter les taux de conservation et de partage de 50 % chacun à 80 % et 85 % fait passer le stock moyen de 13,6 à 34,4 procédures. À gouvernance constante, la probabilité de transition sûre en 30 jours passe de 20,1 % à 27,9 %.
2. **Autorité sans solution de repli**. Augmentez la disponibilité de la solution de repli et observez la dernière étape.
3. **Solution de repli sans autorité**. Rétablissez le pouvoir de décision, puis réduisez la protection de la contestation. Quelle étape bloque l’action ?

Le CSV couvre les mois 0 à 24. Chaque mois correspond à un nouvel incident. Les probabilités cumulées vont de 0 à 1.

## Modèle et limites

Ce modèle pédagogique s’inspire de l’équation (2) et de la section 4.2 de [l’article](https://arxiv.org/abs/2606.00729). Le scénario et les paramètres sont simulés, sans étalonnage clinique ou politique. Exprimez les taux en fractions.

    C(t+1) = (1 − loss) C(t) + opportunities × retention × sharing
    P(detection) = 1 − exp(−C(t)/12)
    P(safe switch) = P(detection) × voice × authority × fallback

C est un effectif moyen. La détection repose sur une loi de Poisson de moyenne C/12. Chaque facteur suivant est conditionnel aux étapes précédentes. L’échelle de 12, la fenêtre de 30 jours et le passage obligatoire par toutes les étapes sont des hypothèses. D’autres voies de correction pourraient modifier les résultats.

## Utilisation hors ligne et vérification

Ouvrez [index.html](https://github.com/kimphuctran/ai-sovereignty-lab/raw/refs/heads/master/index.html) dans un navigateur. L’anglais est la langue initiale. Le menu conserve le scénario, les réglages et le mois. Les en-têtes CSV restent en anglais.

`?lang=en` · `?lang=fr` · `?lang=nl` · `?lang=vi`

Modifiez les équations dans `model.js`, les scénarios dans `ui.js` et la présentation dans `template.html`. Les tests incluent 128 combinaisons aux limites.

    python3 build.py
    node test.js
    node test-ui.js

## Hypothèse à tester

[Souveraineté en IA, équation (1), §6.1](https://arxiv.org/abs/2606.00729). L’information doit circuler, les procédures doivent survivre aux changements de personnel et les incitations doivent favoriser les objections fondées. Ces mécanismes sont complémentaires. Leur somme symbolique ne donne pas un score. À moyens, pouvoirs et solutions de repli comparables, les réseaux qui les réunissent corrigent-ils davantage d’incidents en 30 jours ? Il faut des relevés indépendants pour le vérifier.

Kim Phuc Tran. [Who Can Change Course? An Integrative Review of AI Sovereignty and Collective Learning Capacity](https://arxiv.org/abs/2606.00729). *AI & Society*, in press.

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran)
