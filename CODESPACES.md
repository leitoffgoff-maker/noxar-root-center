# Laboratorio GENESIS
Utilizar el Codespace existente en lugar de crear otro. En la terminal, con el árbol de trabajo limpio:
```bash
git fetch origin
git switch development/genesis-0.4.0
git pull --ff-only
npm test
npm run preview
```
Si hay cambios locales, conservarlos y revisarlos antes de cambiar de rama; no usar reset --hard. En Puertos, abrir 4173 como privado. No publicar el puerto. El contenedor preconfigurado utiliza Node 22; reconstruirlo solo si es necesario. No hacen falta dependencias npm adicionales. Al terminar, detener el servidor con Ctrl+C y detener el Codespace cuando no se utilice para evitar consumo de cuota.
