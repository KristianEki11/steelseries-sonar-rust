//! `--screenshot <file.png>`: draw a fixed number of frames, save the
//! last one and exit. The window stays unfocused so it can run headless
//! while the desktop is busy with something else.

use std::path::PathBuf;

/// How many frames to draw before asking for the picture (the drawing
/// code needs a couple of frames to settle fonts and layout).
pub const FRAMES: u32 = 120;

pub struct Shotter {
    path: PathBuf,
    frame: u32,
    asked: bool,
}

impl Shotter {
    pub fn new(path: PathBuf) -> Self {
        Shotter { path, frame: 0, asked: false }
    }

    /// Called once per frame. After `FRAMES` frames it asks egui for a
    /// screenshot; the image arrives as an event on a later frame.
    pub fn frame(&mut self, ctx: &egui::Context) {
        self.frame += 1;
        if self.frame >= FRAMES && !self.asked {
            self.asked = true;
            ctx.send_viewport_cmd(egui::ViewportCommand::Screenshot);
        }
        for event in ctx.input(|i| i.events.clone()) {
            if let egui::Event::Screenshot { image, .. } = event {
                self.save(&image);
                ctx.send_viewport_cmd(egui::ViewportCommand::Close);
            }
        }
    }

    fn save(&self, image: &egui::ColorImage) {
        let (w, h) = (image.size[0] as u32, image.size[1] as u32);
        let buf: image::RgbaImage =
            image::ImageBuffer::from_raw(w, h, image.as_raw().to_vec()).expect("frame size");
        if let Some(dir) = self.path.parent() {
            if !dir.as_os_str().is_empty() {
                let _ = std::fs::create_dir_all(dir);
            }
        }
        match buf.save(&self.path) {
            Ok(()) => eprintln!("saved {} ({w}x{h})", self.path.display()),
            Err(e) => eprintln!("could not save {}: {e}", self.path.display()),
        }
    }
}
