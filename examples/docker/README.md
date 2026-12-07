# Container example

Freehand has no built-in sandbox. This image installs the **cobusgreyling/FreeHand** fork and keeps Freehand’s home in a volume.

```bash
docker build -t freehand-fork .
docker run --rm -it \
  -v "$PWD":/work \
  -v freehand-home:/freehand-home \
  -e OPENAI_API_KEY \
  freehand-fork -p "Summarize this project."
```

Threat model and ChatGPT sign-in notes: [../../docs/container.md](../../docs/container.md).
