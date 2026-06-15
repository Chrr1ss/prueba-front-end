/* Ejercicio Tipo 4: Simulador de Sueldo Líquido Estimado
Desarrollar un componente funcional en React que realice un cálculo estimado de sueldo líquido mensual considerando descuentos básicos.
Entradas (Inputs) requeridas:
●	Sueldo Bruto: Numérico.
●	Cargas Familiares: Numérico (entero).
●	Porcentaje AFP: Numérico.
●	Salud (Monto/UF): Numérico.

Fórmula de cálculo simplificada:
Líquido = Bruto - (Bruto × (AFP / 100)) - Salud + (Cargas Familiares × 10.000)
Requisito de Estilos Condicionales para el Resultado:
Valor Sueldo Líquido	Categoría / Estado	Color / Alerta Aplicada
 
> $1.500.000	Sueldo Alto	Secondary (Gris) - Ingresos superiores al promedio
$750.000 – $1.500.000	Sueldo Promedio	Warning (Amarillo) - Ingresos estándar
< $750.000	Sueldo Base / Bajo	Danger (Rojo) - Ingresos mínimos o reducidos
 */

import { useState} from "react";


function App() {
  const [bruto, setBruto] = useState('');
  const [cargas, setCargas] = useState('');
  const [afp, setAfp] = useState('');
  const [salud, setSalud] = useState('');
  const [liquido, setLiquido] = useState('');}

  const calcularLiquido = (operador) => {
    const n1 = Number(bruto);
    const n2 = Number(cargas);
    const n3 = Number(afp);
    const n4 = Number(salud);

    if (isNaN(n1) || isNaN(n2) || isNaN(n3) || isNaN(n4)) {
      alert('Por favor, ingresa valores numéricos válidos en todos los campos.');
      return;
    }

    const resultado = n1 - (n1 * (n3 / 100)) - n4 + (n2 * 10000);
    setLiquido(resultado);

    switch (true) {
      case resultado > 1500000:
        alert('Sueldo Alto: Ingresos superiores al promedio');
        break;
      case resultado >= 750000 && resultado <= 1500000:
        alert('Sueldo Promedio: Ingresos estándar');
        break;
      case resultado < 750000:
        alert('Sueldo Base/Bajo: Ingresos mínimos o reducidos');
        break;
      default:
        break;
    }

    const limpiar = () => {
      setBruto('');
      setCargas('');
      setAfp('');
      setSalud('');
      setLiquido('');
    };

  };

  return (
  <div className='container my-5'>
      <div className='row justify-content-center'>
        <div className='col-md-6'>
          <div className='card shadow'>
            <div className='card-header bg-primary text-white'>
              <h3 className='mb-0'>Calculadora de {Nombre || 'Invitado'}</h3>
            </div>
            <div className='card-body'>
              <div className='mb-3'>
                <label className='form-label'>Sueldo Bruto</label>
                <input type='number' className='form-control' value={bruto} onChange={(e) => setBruto(e.target.value)}/>
              </div>
              <div className='mb-3'>
                <label className='form-label'>Cargas Familiares</label>
                <input type='number' className='form-control' value={cargas} onChange={(e) => setCargas(e.target.value)} />
              </div>
              <div className='mb-3'>
                <label className='form-label'>Porcentaje AFP</label>
                <input type='number'className='form-control' value={afp} onChange={(e) => setAfp(e.target.value)}/>
              </div>
              <div className='mb-3'>
                <label className='form-label'>Salud (Monto/UF)</label>
                <input type='number' className='form-control' value={salud} onChange={(e) => setSalud(e.target.value)}/>
              </div>
              <button className='btn btn-primary' onClick={calcularLiquido}>Calcular Sueldo Líquido</button>
              {liquido !== '' && (
                <div className={`alert mt-3 ${liquido > 1500000 ? 'alert-secondary' : liquido >= 750000 && liquido <= 1500000 ? 'alert-warning' : 'alert-danger'}`}> Sueldo Líquido Estimado: ${liquido.toFixed(2)}</div>
              )}
              <button className='btn btn-secondary mt-3' onClick={limpiar}>Limpiar</button>
              </div>
            </div>
          </div>
        </div>
      </div>
  );

export default App;