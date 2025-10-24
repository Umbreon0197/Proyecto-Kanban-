# Tarea: Configurar archivo .gitignore

## Descripción
Crear y configurar un archivo `.gitignore` para excluir archivos y carpetas innecesarios del control de versiones en el repositorio.

## Objetivo
Mantener el repositorio limpio y evitar que archivos temporales o sensibles se suban accidentalmente a GitHub.

## Pasos
1. Crear un archivo llamado `.gitignore` en la raíz del proyecto.
2. Agregar las siguientes reglas comunes:
   ```
   # Node
   node_modules/
   npm-debug.log

   # Entornos
   .env
   .DS_Store

   # Build
   /dist
   /build

   # IDEs y editores
   .vscode/
   .idea/

   # Logs
   *.log
   ```
3. Verificar que los archivos ignorados no se estén versionando:
   ```bash
   git status
   ```
4. Confirmar los cambios y subir el `.gitignore` al repositorio:
   ```bash
   git add .gitignore
   git commit -m "Configurar archivo .gitignore"
   git push
   ```

## Criterio de éxito
El repositorio no debe incluir archivos generados automáticamente ni configuraciones locales.
