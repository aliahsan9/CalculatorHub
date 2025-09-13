import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type UnitType = 'Length' | 'Weight' | 'Temperature';

@Component({
  selector: 'app-converter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './converter.component.html',
  styleUrls: ['./converter.component.scss']
})
export class ConverterComponent {
  // Define unit types
  unitTypes: UnitType[] = ['Length', 'Weight', 'Temperature'];
  selectedType: UnitType = 'Length';

  // Units for each type
  units: Record<UnitType, string[]> = {
    Length: ['Meter', 'Kilometer', 'Centimeter', 'Millimeter', 'Inch', 'Foot', 'Yard', 'Mile'],
    Weight: ['Gram', 'Kilogram', 'Milligram', 'Pound', 'Ounce'],
    Temperature: ['Celsius', 'Fahrenheit', 'Kelvin']
  };

  // Current units based on selected type
  currentUnits: string[] = this.units[this.selectedType];

  inputValue: number = 0;
  fromUnit: string = this.currentUnits[0];
  toUnit: string = this.currentUnits[1];
  result: number | null = null;

  // Update units when type changes
  updateUnits(): void {
    this.currentUnits = this.units[this.selectedType];
    this.fromUnit = this.currentUnits[0];
    this.toUnit = this.currentUnits[1];
    this.inputValue = 0;
    this.result = null;
  }

  // Perform conversion
  convert(): void {
    switch (this.selectedType) {
      case 'Length':
        this.result = this.convertLength(this.inputValue, this.fromUnit, this.toUnit);
        break;
      case 'Weight':
        this.result = this.convertWeight(this.inputValue, this.fromUnit, this.toUnit);
        break;
      case 'Temperature':
        this.result = this.convertTemperature(this.inputValue, this.fromUnit, this.toUnit);
        break;
    }
  }

  /* Length conversion in meters as base */
  private convertLength(value: number, from: string, to: string): number {
    const factors: Record<string, number> = {
      Meter: 1,
      Kilometer: 1000,
      Centimeter: 0.01,
      Millimeter: 0.001,
      Inch: 0.0254,
      Foot: 0.3048,
      Yard: 0.9144,
      Mile: 1609.34
    };
    return value * factors[from] / factors[to];
  }

  /* Weight conversion in grams as base */
  private convertWeight(value: number, from: string, to: string): number {
    const factors: Record<string, number> = {
      Gram: 1,
      Kilogram: 1000,
      Milligram: 0.001,
      Pound: 453.592,
      Ounce: 28.3495
    };
    return value * factors[from] / factors[to];
  }

  /* Temperature conversion */
  private convertTemperature(value: number, from: string, to: string): number {
    let celsius: number;

    if (from === 'Celsius') celsius = value;
    else if (from === 'Fahrenheit') celsius = (value - 32) * 5 / 9;
    else celsius = value - 273.15; // Kelvin

    if (to === 'Celsius') return celsius;
    else if (to === 'Fahrenheit') return celsius * 9 / 5 + 32;
    else return celsius + 273.15; // Kelvin
  }
}
