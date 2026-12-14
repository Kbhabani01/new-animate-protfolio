# Public Audio Assets Directory

Drop your audio recordings and mechanical SFX here. The portfolio web app automatically detects and plays these files, and falls back to synthesized Web Audio API sounds if they are not yet present.

## Expected Files:
1. `intro-narration.mp3` — Hero welcome voiceover (Side A, ~42 seconds)
2. `tape-track-01.mp3` — NALCO Complaint Management System story (~65 seconds)
3. `tape-track-02.mp3` — Blood Disease AI System story (~78 seconds)
4. `tape-track-03.mp3` — Movie Theater UI/UX & Motion story (~54 seconds)
5. `sfx-click.mp3` — Mechanical cassette deck solenoid click sound
6. `sfx-rewind.mp3` — Mechanical tape rewind whoosh sound

All paths are configured in `src/data/portfolioData.ts`.
