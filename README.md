# Candy Chat Exporter

> Exportez l'intégralité d'une conversation Candy.ai dans un fichier texte (.txt) directement depuis votre navigateur.

Aucune installation n'est nécessaire. Le script s'exécute depuis les outils de développement du navigateur et génère automatiquement un fichier texte contenant tous les messages de la conversation.

---

## 📦 Contenu du dépôt

| Fichier | Description |
| ---------- | ---------- |
| [README.md](./README.md) | Tutoriel complet d'utilisation |
| [export-candy-chat.js](./export-candy-chat.js) | Script d'export des conversations |
| [images/](./images/) | Captures d'écran utilisées dans le tutoriel |

---

## Fonctionnalités

✅ Export de tous les messages d'une conversation

✅ Respect de l'ordre chronologique

✅ Génération automatique d'un fichier texte (.txt)

✅ Aucune installation requise

✅ Exécution directe depuis le navigateur

---

## Prérequis

- Un compte Candy.ai
- Une conversation à exporter
- Un navigateur moderne (Chrome, Edge, Brave, Firefox, etc.)

---

# Tutoriel

## Étape 1 : Ouvrir les outils de développement

1. Ouvrez la conversation que vous souhaitez exporter.
2. Ouvrez les outils de développement de votre navigateur :
   - `F12`
   - `Ctrl + Shift + C`
   - ou **Clic droit → Inspecter**

Vous devriez voir apparaître une fenêtre similaire à celle-ci.

![Ouverture des outils de développement](./images/01-open-devtools.png)

---

## Étape 2 : Récupérer l'identifiant de la conversation

1. Cliquez dans la barre d'adresse de votre navigateur.
2. Repérez la partie suivante dans l'URL :

```text
?conversation_id=XXXXXXXXX
```

3. Copiez le nombre situé après `conversation_id=`.

Exemple :

```text
https://candy.ai/fr/conversations/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx?conversation_id=136202419
```

Dans cet exemple, l'identifiant de conversation est :

```text
136202419
```

✅ Notez cet identifiant : il vous sera demandé lors de l'exécution du script.

![Récupération de l'identifiant de conversation](./images/02-conversation-id.png)


---

## Étape 3 : Ouvrir la console JavaScript

1. Cliquez sur l'onglet **Console**.
2. Si celui-ci n'est pas visible, utilisez les chevrons **`>>`** pour afficher les onglets supplémentaires.
3. Une zone de saisie précédée d'un symbole `>` doit apparaître.

C'est dans cette zone que le script sera exécuté.

![Onglet Console](./images/03-console.png)

---

## Étape 4 : Copier le script

1. Ouvrez le fichier **[export-candy-chat.js](./export-candy-chat.js)**.
2. Cliquez sur **Raw**.
3. Sélectionnez puis copiez l'intégralité du contenu du fichier.
4. Revenez dans la console du navigateur.
5. Collez le script.

⚠️ Copiez toujours le script directement depuis le fichier `.js` afin d'éviter les erreurs de formatage liées aux copier-coller depuis une page web ou un document PDF.

---

## Étape 5 : Exécuter le script

1. Appuyez sur **Entrée**.
2. Une fenêtre s'ouvrira et vous demandera l'identifiant de la conversation.
3. Collez l'identifiant récupéré à l'étape 2.
4. Validez.

Le script récupérera automatiquement tous les messages de la conversation.

![Fenêtre de saisie de l'identifiant](./images/04-prompt-id.png)

---

## Étape 6 : Télécharger la conversation

Une fois le traitement terminé, un fichier texte sera automatiquement téléchargé.

Son nom ressemblera à :

```text
conversation_123456789.txt
```

🎉 L'export est terminé !

Vous disposez désormais d'une copie complète de votre conversation au format texte.

![Export terminé](./images/05-export-finished.png)

---

# Dépannage

## Impossible de coller le script dans la console

Certains navigateurs bloquent le collage direct dans la console par mesure de sécurité.

Si vous voyez un message similaire à :

```text
Warning: Don't paste code into the DevTools Console...
```

Tapez simplement :

```text
allow pasting
```

puis appuyez sur **Entrée**.

Vous pourrez ensuite coller le script normalement.

![Autoriser le collage](./images/06-allow-pasting.png)

---

## Aucun fichier n'est téléchargé

Vérifiez que :

- l'identifiant de conversation est correct ;
- la conversation contient des messages ;
- vous êtes toujours connecté à votre compte Candy.ai.

---

## Une erreur apparaît dans la console

Assurez-vous :

- d'utiliser la dernière version du script ;
- de copier le script directement depuis le fichier `export-candy-chat.js` ;
- de ne pas modifier le code avant son exécution.

---

# Arborescence du projet

```text
candy-chat-exporter/
│
├── README.md
├── export-candy-chat.js
└── images/
    ├── 01-open-devtools.png
    ├── 02-conversation-id.png
    ├── 03-console.png
    ├── 04-prompt-id.png
    ├── 05-export-finished.png
    └── 06-allow-pasting.png
```

---

# Avertissement

Ce projet est destiné à l'export et à l'archivage de vos propres conversations.

Il est de votre responsabilité de respecter les conditions d'utilisation de Candy.ai ainsi que la réglementation applicable à vos données.

---

# Licence

Distribué sous licence MIT.
