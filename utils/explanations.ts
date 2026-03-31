
import { FORMULAS } from '../constants';

export const generateExplanation = (id: string, params: number[], result: string): string => {
  const formula = FORMULAS.find(f => f.id === id);
  if (!formula) return "Formula not found.";

  const name = formula.name.toUpperCase();
  const paramList = formula.parameters.map((p, i) => `- ${p}: ${params[i]}`).join('\n');

  let derivation = "";

  switch (id) {
    case 'quad': {
      const [a, b, c] = params;
      const d = b * b - 4 * a * c;
      derivation = `1. **Identify Coefficients**:
   - a = ${a}
   - b = ${b}
   - c = ${c}

2. **Calculate Discriminant (D)**:
   - Formula: D = b² - 4ac
   - D = (${b})² - 4 * (${a}) * (${c})
   - D = ${b * b} - ${4 * a * c}
   - **D = ${d}**

3. **Analyze Roots**:
   - ${d > 0 ? "D > 0: Two distinct real roots exist." : d === 0 ? "D = 0: One repeated real root exists." : "D < 0: Roots are complex (imaginary)."}

4. **Apply Quadratic Formula**:
   - x = [-b ± √D] / 2a
   - x = [-(${b}) ± √(${d})] / (2 * ${a})
   - x = [${-b} ± ${d >= 0 ? Math.sqrt(d).toFixed(3) : `√(${d})`}] / ${2 * a}`;
      break;
    }
    case 'trig_sin':
      derivation = `1. **Definition**: Sine (sin) is the ratio of the **Opposite** side to the **Hypotenuse**.
2. **Formula**: sin(θ) = Opp / Hyp
3. **Substitution**:
   - Opposite = ${params[0]}
   - Hypotenuse = ${params[1]}
4. **Calculation**: ${params[0]} ÷ ${params[1]} = **${result}**`;
      break;
    case 'trig_cos':
      derivation = `1. **Definition**: Cosine (cos) is the ratio of the **Adjacent** side to the **Hypotenuse**.
2. **Formula**: cos(θ) = Adj / Hyp
3. **Substitution**:
   - Adjacent = ${params[0]}
   - Hypotenuse = ${params[1]}
4. **Calculation**: ${params[0]} ÷ ${params[1]} = **${result}**`;
      break;
    case 'trig_tan':
      derivation = `1. **Definition**: Tangent (tan) is the ratio of the **Opposite** side to the **Adjacent** side.
2. **Formula**: tan(θ) = Opp / Adj
3. **Substitution**:
   - Opposite = ${params[0]}
   - Adjacent = ${params[1]}
4. **Calculation**: ${params[0]} ÷ ${params[1]} = **${result}**`;
      break;
    case 'log':
      derivation = `1. **Definition**: Logarithm is the exponent to which a base must be raised to produce a given value.
2. **Formula**: log_base(value) = log(value) / log(base)
3. **Substitution**:
   - Value = ${params[0]}
   - Base = ${params[1]}
4. **Calculation**: log(${params[0]}) / log(${params[1]}) = **${result}**`;
      break;
    case 'dist':
      const dx = params[2] - params[0];
      const dy = params[3] - params[1];
      derivation = `1. **Formula**: d = √[(x₂ - x₁)² + (y₂ - y₁)²]
2. **Calculate Differences**:
   - Δx = ${params[2]} - ${params[0]} = ${dx}
   - Δy = ${params[3]} - ${params[1]} = ${dy}
3. **Square & Sum**:
   - (${dx})² + (${dy})² = ${dx * dx} + ${dy * dy} = ${dx * dx + dy * dy}
4. **Final Root**: √(${dx * dx + dy * dy}) = **${result}**`;
      break;
    case 'slope':
      derivation = `1. **Definition**: Slope (m) is the "rise over run".
2. **Formula**: m = (y₂ - y₁) / (x₂ - x₁)
3. **Calculation**:
   - Rise (Δy) = ${params[0]} - ${params[1]} = ${params[0] - params[1]}
   - Run (Δx) = ${params[2]} - ${params[3]} = ${params[2] - params[3]}
4. **Result**: ${params[0] - params[1]} / ${params[2] - params[3]} = **${result}**`;
      break;
    case 'hcf': {
      const gcd = (a: number, b: number): number => {
        a = Math.abs(a); b = Math.abs(b);
        while (b) { a %= b; [a, b] = [b, a]; }
        return a;
      };
      
      let steps = "";
      if (params.length === 2) {
        let a = Math.abs(params[0]);
        let b = Math.abs(params[1]);
        steps = `1. **Euclidean Algorithm Steps**:\n`;
        let stepNum = 1;
        while (b) {
          const r = a % b;
          steps += `   - Step ${stepNum}: ${a} ÷ ${b} = ${Math.floor(a/b)} with remainder **${r}**\n`;
          a = b;
          b = r;
          stepNum++;
        }
        steps += `2. **Result**: The last non-zero remainder is **${a}**.`;
      } else {
        steps = `1. **Method**: Successive GCD reduction for the set {${params.join(', ')}}.
2. **Process**:
   - GCD(${params[0]}, ${params[1]}) = ${gcd(params[0], params[1])}
   ${params.slice(2).map((p, i) => {
     const currentGcd = params.slice(0, i + 2).reduce((acc, v) => gcd(acc, v));
     return `- GCD(${currentGcd}, ${p}) = ${gcd(currentGcd, p)}`;
   }).join('\n   ')}
3. **Final HCF**: The common divisor for all values is **${result}**.`;
      }

      derivation = `**Highest Common Factor (HCF)** is the largest positive integer that divides each of the integers without a remainder.

${steps}`;
      break;
    }
    case 'lcm': {
      const gcd = (a: number, b: number): number => {
        a = Math.abs(a); b = Math.abs(b);
        while (b) { a %= b; [a, b] = [b, a]; }
        return a;
      };
      
      let steps = "";
      if (params.length === 2) {
        const a = Math.abs(params[0]);
        const b = Math.abs(params[1]);
        const g = gcd(a, b);
        steps = `1. **Find GCD first**: GCD(${a}, ${b}) = ${g}
2. **Apply Formula**: LCM(a, b) = (|a * b|) / GCD(a, b)
3. **Calculation**: (${a} * ${b}) / ${g} = ${a * b} / ${g} = **${result}**`;
      } else {
        steps = `1. **Method**: Successive LCM reduction for the set {${params.join(', ')}}.
2. **Formula**: LCM(a, b) = (a * b) / GCD(a, b)
3. **Process**:
   - LCM(${params[0]}, ${params[1]}) = ${(Math.abs(params[0] * params[1])) / gcd(params[0], params[1])}
   ${params.slice(2).map((p, i) => {
     const currentLcm = params.slice(0, i + 2).reduce((acc, v) => {
       const g = gcd(acc, v);
       return Math.abs(acc * v) / g;
     });
     const nextLcm = Math.abs(currentLcm * p) / gcd(currentLcm, p);
     return `- LCM(${currentLcm}, ${p}) = ${nextLcm}`;
   }).join('\n   ')}
4. **Final LCM**: The smallest common multiple is **${result}**.`;
      }

      derivation = `**Least Common Multiple (LCM)** is the smallest positive integer that is divisible by both (or all) of the numbers.
      
${steps}`;
      break;
    }
    case 'sum': {
      derivation = `1. **Definition**: Sum (Σ) is the result of adding all values in a set.
2. **Values**: {${params.join(', ')}}
3. **Calculation**: ${params.join(' + ')} = **${result}**`;
      break;
    }
    case 'avg': {
      const sum = params.reduce((a, b) => a + b, 0);
      derivation = `1. **Definition**: Average (Arithmetic Mean) is the sum of all values divided by the number of values.
2. **Sum**: ${params.join(' + ')} = ${sum}
3. **Count**: ${params.length}
4. **Calculation**: ${sum} / ${params.length} = **${result}**`;
      break;
    }
    case 'arith_sum':
      const n = params[1];
      const a = params[0];
      const d = params[2];
      derivation = `1. **Formula**: Sₙ = (n/2) * [2a + (n-1)d]
2. **Variables**:
   - n = ${n} (terms)
   - a = ${a} (first term)
   - d = ${d} (difference)
3. **Calculation**:
   - (n/2) = ${n / 2}
   - [2a + (n-1)d] = ${2 * a} + ${(n - 1) * d} = ${2 * a + (n - 1) * d}
4. **Final Sum**: ${n / 2} * ${2 * a + (n - 1) * d} = **${result}**`;
      break;
    case 'force':
      derivation = `1. **Newton's Second Law**: Force equals mass times acceleration.
2. **Formula**: F = m * a
3. **Substitution**:
   - Mass (m) = ${params[0]} kg
   - Acceleration (a) = ${params[1]} m/s²
4. **Calculation**: ${params[0]} * ${params[1]} = **${result}**`;
      break;
    case 'net_force':
      derivation = `1. **Definition**: Net Force (ΣF) is the vector sum of all individual forces acting on an object.
2. **Forces**: {${params.join(' N, ')} N}
3. **Calculation**: ${params.join(' + ')} = **${result}**`;
      break;
    case 'ohm':
      derivation = `1. **Ohm's Law**: Voltage equals current times resistance.
2. **Formula**: V = I * R
3. **Substitution**:
   - Current (I) = ${params[0]} A
   - Resistance (R) = ${params[1]} Ω
4. **Calculation**: ${params[0]} * ${params[1]} = **${result}**`;
      break;
    case 'res_series':
      derivation = `1. **Definition**: In a series circuit, total resistance is the sum of all individual resistances.
2. **Formula**: R_total = R₁ + R₂ + ... + Rₙ
3. **Resistances**: {${params.join(' Ω, ')} Ω}
4. **Calculation**: ${params.join(' + ')} = **${result}**`;
      break;
    case 'res_parallel':
      const invSum = params.reduce((a, b) => a + (1 / b), 0);
      derivation = `1. **Definition**: In a parallel circuit, the reciprocal of total resistance is the sum of the reciprocals of individual resistances.
2. **Formula**: 1/R_total = 1/R₁ + 1/R₂ + ... + 1/Rₙ
3. **Resistances**: {${params.join(' Ω, ')} Ω}
4. **Reciprocal Sum**: ${params.map(p => `1/${p}`).join(' + ')} = ${invSum.toFixed(4)}
5. **Final Resistance**: 1 / ${invSum.toFixed(4)} = **${result}**`;
      break;
    case 'kin1':
      derivation = `1. **Kinematic Equation**: Final velocity equals initial velocity plus acceleration times time.
2. **Formula**: v = u + at
3. **Substitution**:
   - Initial Velocity (u) = ${params[0]} m/s
   - Acceleration (a) = ${params[1]} m/s²
   - Time (t) = ${params[2]} s
4. **Calculation**: ${params[0]} + (${params[1]} * ${params[2]}) = **${result}**`;
      break;
    case 'work':
      derivation = `1. **Definition**: Work is done when a force acts upon an object to cause a displacement.
2. **Formula**: W = F * d
3. **Substitution**:
   - Force (F) = ${params[0]} N
   - Distance (d) = ${params[1]} m
4. **Calculation**: ${params[0]} * ${params[1]} = **${result}**`;
      break;
    case 'power':
      derivation = `1. **Definition**: Power is the rate at which work is done.
2. **Formula**: P = W / t
3. **Substitution**:
   - Work (W) = ${params[0]} J
   - Time (t) = ${params[1]} s
4. **Calculation**: ${params[0]} / ${params[1]} = **${result}**`;
      break;
    case 'grav':
      derivation = `1. **Formula**: Weight (Force) = mass * gravity
2. **Constant**: Acceleration due to gravity (g) ≈ 9.8 m/s²
3. **Substitution**:
   - Mass (m) = ${params[0]} kg
4. **Calculation**: ${params[0]} * 9.8 = **${result}**`;
      break;
    case 'energy_k':
      derivation = `1. **Formula**: Kinetic Energy KE = 0.5 * m * v²
2. **Substitution**:
   - Mass (m) = ${params[0]} kg
   - Velocity (v) = ${params[1]} m/s
3. **Calculation**: 0.5 * ${params[0]} * (${params[1]})² = **${result}**`;
      break;
    case 'energy_p':
      derivation = `1. **Formula**: Potential Energy PE = m * g * h
2. **Constant**: Acceleration due to gravity (g) ≈ 9.8 m/s²
3. **Substitution**:
   - Mass (m) = ${params[0]} kg
   - Height (h) = ${params[1]} m
4. **Calculation**: ${params[0]} * 9.8 * ${params[1]} = **${result}**`;
      break;
    case 'molar':
      derivation = `1. **Formula**: Molarity (M) = Moles of Solute / Liters of Solution
2. **Substitution**:
   - Moles = ${params[0]} mol
   - Liters = ${params[1]} L
3. **Calculation**: ${params[0]} / ${params[1]} = **${result}**`;
      break;
    case 'avg_molar':
      const molarSum = params.reduce((a, b) => a + b, 0);
      derivation = `1. **Definition**: Average Molarity is the arithmetic mean of multiple molar concentrations.
2. **Concentrations**: {${params.join(' M, ')} M}
3. **Calculation**: (${params.join(' + ')}) / ${params.length} = **${result}**`;
      break;
    case 'gas_p':
      derivation = `1. **Ideal Gas Law**: PV = nRT => P = nRT / V
2. **Constant**: Ideal Gas Constant (R) = 0.0821 L·atm/(mol·K)
3. **Substitution**:
   - n = ${params[0]} mol
   - T = ${params[1]} K
   - V = ${params[2]} L
4. **Calculation**: (${params[0]} * 0.0821 * ${params[1]}) / ${params[2]} = **${result}**`;
      break;
    case 'mass':
      derivation = `1. **Formula**: Density (ρ) = Mass / Volume
2. **Substitution**:
   - Mass = ${params[0]} g
   - Volume = ${params[1]} mL
3. **Calculation**: ${params[0]} / ${params[1]} = **${result}**`;
      break;
    case 'ph':
      derivation = `1. **Formula**: pH = -log₁₀([H⁺])
2. **Substitution**:
   - [H⁺] = ${params[0]} mol/L
3. **Calculation**: The negative base-10 logarithm of the concentration.
4. **Result**: **${result}**`;
      break;
    case 'dilution':
      derivation = `1. **Formula**: M₁V₁ = M₂V₂ => V₂ = (M₁ * V₁) / M₂
2. **Substitution**:
   - M₁ = ${params[0]} M
   - V₁ = ${params[1]} L
   - M₂ = ${params[2]} M
3. **Calculation**: (${params[0]} * ${params[1]}) / ${params[2]} = **${result}**`;
      break;
    case 'si':
      derivation = `1. **Formula**: Simple Interest = (P * R * T) / 100
2. **Substitution**:
   - Principal (P) = ${params[0]}
   - Rate (R) = ${params[1]}%
   - Time (T) = ${params[2]} years
3. **Calculation**: (${params[0]} * ${params[1]} * ${params[2]}) / 100 = **${result}**`;
      break;
    case 'ci':
      derivation = `1. **Formula**: A = P(1 + r/n)^(nt)
2. **Variables**:
   - P = ${params[0]}
   - r = ${params[1]}%
   - t = ${params[2]} years
   - n = ${params[3]} (compounds/year)
3. **Calculation**: ${params[0]} * (1 + (${params[1]}/100)/${params[3]})^(${params[3]}*${params[2]}) = **${result}**`;
      break;
    case 'emi':
      derivation = `1. **Formula**: EMI = [P * r * (1+r)ⁿ] / [(1+r)ⁿ - 1]
2. **Variables**:
   - P = ${params[0]} (Principal)
   - r = ${params[1]}% (Annual Rate)
   - n = ${params[2]} (Months)
3. **Process**: Monthly interest rate is calculated, then applied to the standard amortization formula.
4. **Result**: **${result}**`;
      break;
    case 'total_cost':
      derivation = `1. **Definition**: Total Cost is the sum of all individual item costs.
2. **Costs**: {${params.join(', ')}}
3. **Calculation**: ${params.join(' + ')} = **${result}**`;
      break;
    case 'tax':
      derivation = `1. **Formula**: Tax = Amount * (Rate / 100)
2. **Substitution**:
   - Amount = ${params[0]}
   - Rate = ${params[1]}%
3. **Calculation**: ${params[0]} * (${params[1]} / 100) = **${result}**`;
      break;
    case 'margin':
      derivation = `1. **Formula**: Margin % = [(Price - Cost) / Price] * 100
2. **Calculation**:
   - Profit = ${params[1]} - ${params[0]} = ${params[1] - params[0]}
   - Margin = (${params[1] - params[0]} / ${params[1]}) * 100 = **${result}**`;
      break;
    case 'c2f':
      derivation = `1. **Formula**: °F = (°C * 1.8) + 32
2. **Calculation**: (${params[0]} * 1.8) + 32 = **${result}**`;
      break;
    case 'f2c':
      derivation = `1. **Formula**: °C = (°F - 32) / 1.8
2. **Calculation**: (${params[0]} - 32) / 1.8 = **${result}**`;
      break;
    case 'km2m':
      derivation = `1. **Conversion Factor**: 1 Km ≈ 0.621371 Mi
2. **Calculation**: ${params[0]} * 0.621371 = **${result}**`;
      break;
    case 'kg2lb':
      derivation = `1. **Conversion Factor**: 1 Kg ≈ 2.20462 Lb
2. **Calculation**: ${params[0]} * 2.20462 = **${result}**`;
      break;
    case 'm2f':
      derivation = `1. **Conversion Factor**: 1 Meter ≈ 3.28084 Ft
2. **Calculation**: ${params[0]} * 3.28084 = **${result}**`;
      break;
    default:
      derivation = "Step-by-step derivation not available for this formula.";
  }

  return `### ${name}

#### 1. PARAMETERS
${paramList}

#### 2. STEP-BY-STEP DERIVATION
${derivation}

#### 3. FINAL VERIFICATION
The calculated result is **${result}**.`;
};
