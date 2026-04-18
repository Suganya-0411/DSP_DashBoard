const experiments = {
    1: {
        title: "Generation of Signals",
        aim: "To generate the given set of basic signals such as unit step, impulse, ramp, rectangular, triangular, sine and cosine signals.",
        algorithm: [
            "Initialize the time period for the sequence.",
            "Design the function for each signal type (Impulse, Step, Ramp, Sine, etc.).",
            "Use subplot to display multiple waveforms in a single window.",
            "Use plot() for continuous-time signals and plot2d3() for discrete-time signals.",
            "Label the axes and provide appropriate titles."
        ],
        code: `clear; close;
// Continuous time signals
t = -5:0.01:5;
[r,c] = size(t);

// Impulse Signal
delta = [zeros(1,(c-1)/2), ones(1,1), zeros(1,(c-1)/2)];
subplot(4,2,1); plot(t, delta);
title('Impulse Signal');

// Step Signal
A = 1; t1 = 0:0.01:10;
u = A * ones(1, length(t1));
subplot(4,2,2); plot(t1, u);
title('Step Signal');

// Ramp Signal
r = t1;
subplot(4,2,3); plot(t1, r);
title('Ramp Signal');

// Sinusoidal Signal
f = 1; A6 = 2; t4 = 0:0.001:1;
Sin_Sig = A6 * sin(2*%pi*f*t4);
subplot(4,2,5); plot(t4, Sin_Sig);
title('Sinusoidal Signal');

// Discrete Time Signals
n = -2:1:2;
del_discrete = [zeros(1,2), ones(1,1), zeros(1,2)];
figure;
subplot(2,2,1); plot2d3(n, del_discrete);
title('Unit Impulse Sequence');

n1 = 0:1:5;
subplot(2,2,2); plot2d3(n1, ones(1,6));
title('Unit Step Sequence');

n2 = 0:1:10;
subplot(2,2,3); plot2d3(n2, n2);
title('Unit Ramp Sequence');`,
        images: ["images/ex-1a.jpeg", "images/ex-1b.png"]
    },
    2: {
        title: "Linear Convolution",
        aim: "To perform linear convolution of two given sequences using SCILAB.",
        algorithm: [
            "Read the input sequences x(n) and h(n).",
            "Perform linear convolution using the built-in conv() function.",
            "Calculate the output sequence length as L = L1 + L2 - 1.",
            "Plot the input and output sequences using subplot and plot2d3().",
            "Display the numeric results in the console."
        ],
        code: `clear; close;
x = input('Enter the sequence x: ');
h = input('Enter the sequence h: ');
y = conv(x, h);

subplot(3,1,1); plot2d3(x); 
xlabel('samples'); ylabel('amplitude'); title('Signal x');

subplot(3,1,2); plot2d3(h); 
xlabel('samples'); ylabel('amplitude'); title('Signal h');

subplot(3,1,3); plot2d3(y); 
xlabel('samples'); ylabel('amplitude'); title('Linear Convolution y');

disp('x=', x);
disp('h=', h);
disp('Y=', y);`,
        images: ["images/ex-2.png"]
    },
    3: {
        title: "Circular Convolution",
        aim: "To perform circular convolution of two given sequences.",
        algorithm: [
            "Read input sequences x1(n) and x2(n).",
            "Calculate the maximum length N of the sequences.",
            "Zero-pad both sequences to length N.",
            "Compute the product of their DFTs.",
            "The IDFT of the product gives the circular convolution result.",
            "Plot and display the final sequence."
        ],
        code: `clear; close;
x1 = input('Enter the first sequence: ');
x2 = input('Enter the second sequence: ');

n1 = length(x1);
n2 = length(x2);
N = max(n1, n2);

// Zero padding
x1 = [x1, zeros(1, N-n1)];
x2 = [x2, zeros(1, N-n2)];

X1 = fft(x1);
X2 = fft(x2);
Y = X1 .* X2;
y = ifft(Y);

subplot(3,1,1); plot2d3(x1); title('Signal x1');
subplot(3,1,2); plot2d3(x2); title('Signal x2');
subplot(3,1,3); plot2d3(real(y)); title('Circular Convolution');

disp('Circular result:', real(y));`,
        images: ["images/ex-3.png"]
    },
    4: {
        title: "Auto Correlation",
        aim: "To perform Auto Correlation for the discrete sequences.",
        algorithm: [
            "Read the input sequence x(n).",
            "Compute autocorrelation using the function xcorr(x, x).",
            "Define the lag range from -(N-1) to (N-1).",
            "Plot the sequence and the outcome.",
            "Display the numeric result sequence."
        ],
        code: `clc; clear all;
x = input('Enter the sequence: ');
y = xcorr(x, x);
lags = -(length(x)-1):(length(x)-1);

subplot(2,1,1); plot2d3(x);
title('Input sequence');

subplot(2,1,2); plot2d3(lags, y);
title('Output autocorrelation');

disp('The resultant is:', y);`,
        images: ["images/ex-4.png"]
    },
    5: {
        title: "Cross Correlation",
        aim: "To perform Cross Correlation for two discrete sequences.",
        algorithm: [
            "Read input sequences x(n) and y(n).",
            "Perform cross-correlation using xcorr(x, y).",
            "Plot the inputs and the cross-correlated result.",
            "Display values in the console."
        ],
        code: `clc; clear all;
x = input('Enter the first sequence: ');
y = input('Enter the second sequence: ');
z = xcorr(x, y);

subplot(3,1,1); plot2d3(x); title('Signal x');
subplot(3,1,2); plot2d3(y); title('Signal y');
subplot(3,1,3); plot2d3(z); title('Cross Correlation Result');

disp('The resultant is:', z);`,
        images: ["images/ex-5.png"]
    },
    6: {
        title: "Frequency Analysis using DFT",
        aim: "To perform frequency analysis of a discrete signal using DFT.",
        algorithm: [
            "Read the input sequence x(n).",
            "Define the number of DFT points N.",
            "Compute the DFT using fft(x, N).",
            "Calculate magnitude and phase of X(k).",
            "Plot magnitude and phase responses."
        ],
        code: `clc; clear all;
x = input('Enter the sequence: ');
N = input('Enter the value of N for DFT: ');
X = fft(x, N);

magX = abs(X);
phaseX = atan(imag(X), real(X));

subplot(2,1,1); plot2d3(magX);
title('Magnitude Response');
subplot(2,1,2); plot2d3(phaseX);
title('Phase Response');

disp('DFT X(k) =', X);`,
        images: ["images/ex-6a.png", "images/ex-6b.png"]
    },
    7: {
        title: "FIR Filter Design",
        aim: "To design FIR filters (LPF/HPF/BPF/BSF) using windowing techniques.",
        algorithm: [
            "Select the filter type (LPF, HPF, etc.).",
            "Choose the window function (Rectangular, Hamming, etc.).",
            "Specify the filter length and cutoff frequency.",
            "Compute the filter coefficients h(n).",
            "Analyze the magnitude and phase response."
        ],
        code: `// FIR LPF design using Hamming window
N = 21; // filter length
wc = 0.5 * %pi; // Cutoff frequency
w = window('hm', N);

n = -(N-1)/2 : (N-1)/2;
h = sin(wc * n) ./ (%pi * n);
h((N-1)/2 + 1) = wc / %pi; // Handling n=0

h_win = h .* w;
[hzm, fr] = frmag(h_win, 1, 256);
plot(fr, hzm);
title('FIR Filter Magnitude Response');`,
        images: ["images/ex-7a.png", "images/ex-7b.png", "images/ex-7c.png", "images/ex-7d.png"]
    },
    8: {
        title: "IIR Filter Design",
        aim: "To design Butterworth and Chebyshev IIR filters.",
        algorithm: [
            "Determine the filter order and cutoff frequency.",
            "Choose filter type (Butterworth or Chebyshev).",
            "Convert analog specifications to digital filter coefficients.",
            "Analyze the filter using frequency response plots."
        ],
        code: `clc; clear all;
N = input('Enter order of filter: ');
wc = input('Enter the cutoff frequency: ');
c = input('Choice: 1.LPF 2.HPF : ');

if c == 1 then
    hz = iir(N, 'lp', 'butt', [wc/256 0], [0 0]);
else
    hz = iir(N, 'hp', 'butt', [wc/256 0], [0 0]);
end

[hzm, fr] = frmag(hz, 256);
plot(fr, hzm);
title('IIR Filter Response');`,
        images: ["images/ex-8a.png", "images/ex-8b.png", "images/ex-8c.png", "images/ex-8d.png"]
    }
};
