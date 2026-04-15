use wasm_bindgen::prelude::*;

/// Adds two numbers — the simplest possible WASM function.
/// Replace this with your real DSP / compute kernel.
#[wasm_bindgen]
pub fn add(a: i32, b: i32) -> i32 {
    a + b
}

/// Example: a slightly more useful function — FIR low-pass filter
#[wasm_bindgen]
pub struct FirFilter {
    coeffs: Vec<f32>,
    delay_line: Vec<f32>,
    pos: usize,
}

#[wasm_bindgen]
impl FirFilter {
    #[wasm_bindgen(constructor)]
    pub fn new(num_taps: usize) -> Self {
        // Uniform low-pass coefficients (placeholder — replace with your own)
        let coeff = 1.0 / num_taps as f32;
        FirFilter {
            coeffs: vec![coeff; num_taps],
            delay_line: vec![0.0; num_taps],
            pos: 0,
        }
    }

    pub fn process(&mut self, input: f32) -> f32 {
        self.delay_line[self.pos] = input;
        self.pos = (self.pos + 1) % self.coeffs.len();
        let mut output = 0.0;
        for i in 0..self.coeffs.len() {
            let idx = (self.pos + i) % self.coeffs.len();
            output += self.coeffs[i] * self.delay_line[idx];
        }
        output
    }
}
