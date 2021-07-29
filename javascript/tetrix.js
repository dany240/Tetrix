//el usuario sera 



export class Tetrix {
    constructor(m, n, us1, us2) {
        this.Tablero = [];
        this.Tablero.length = m;
        this.us = new Array(3);
        this.esquinas_sup = new Array(3);
        this.esquinas_in = new Array(3);
        this.Turno_usuario = 0;
        console.log("se inicio el triki");

        if (m != n) throw "Error datos incorrectos"
        this.us[0] = { "usuario": us1, "num": 0, "filas": 0, "columnas": 0, "esquinas": 0 };
        this.us[1] = { "usuario": us2, "num": 0, "filas": 0, "columnas": 0, "esquinas": 0 };
        for (let i = 0; i < m; i++) {
            for (let j = 0; j < n; j++) {
                if (j == 0) this.Tablero[i] = [];
                if (j - i == 0) this.esquinas_sup[this.esquinas_sup.length] = { "x": i, "y": j };
                if (j + i == n - 1) this.esquinas_in[this.esquinas_in.length] = { "x": i, "y": j };
                this.Tablero[i][j] = null;
            }
        }
        console.log(this.esquinas_in);
        console.log(this.esquinas_sup);

    }
    orden_usuario() {

        if (this.Turno_usuario == 1) {
            this.Turno_usuario = 0;
        } else {
            this.Turno_usuario++;
        }
    }
    insertar_array(x, y) {
        /*Inserta los elementos del sistema */
        if (x < 0 || y < 0) return "Error fuera del rango";
        if (x < 3 && y < 3) {
            if (this.Tablero[x][y] == null) {
                this.Tablero[parseInt(x)][parseInt(y)] = this.us[this.Turno_usuario].usuario;
                return this.Ganador();
            }
            return "celda ocupada";
        }
        return "Error fuera del rango";
    }


    Ganador() {
        //validar filas columnas 
        var fila, columna;
        for (let i = 0; i < this.Tablero.length; i++) {
            for (let j = 0; j < this.Tablero[0].length; j++) {
                fila = this.Tablero[j][i];
                columna = this.Tablero[i][j];
                this.us.forEach(function(value) {
                    if (fila != null && fila == value.usuario) {
                        value.num = value.num + 1;
                        value.filas = value.filas + 1;
                    }
                    if (columna != null && columna == value.usuario) {
                        value.num = value.num + 1;
                        value.columnas = value.columnas + 1;
                    }
                });
            }
            //revisa si el if esta en columnas o filas
            if (this.us[0].filas == this.Tablero.length || this.us[0].columnas == this.Tablero.length) return this.us[0].usuario;
            if (this.us[1].filas == this.Tablero.length || this.us[1].columnas == this.Tablero.length) return this.us[1].usuario;
            this.us[0].filas = this.us[0].columnas = 0;
            this.us[1].filas = this.us[1].columnas = 0;
        }
        // validar empate
        if (this.us[0].num == this.Tablero.length * this.Tablero.length + 1 && this.us[1].num == this.Tablero.length * this.Tablero.length - 1) return "Empate";
        this.us[1].num = this.us[0].num = 0;

        //validar esquinas superiores
        var temp = this;
        this.esquinas_sup.forEach(function(value) {
            temp.us.forEach(function(v, index, array) {
                if (v.usuario == temp.Tablero[value.x][value.y]) {
                    v.esquinas = v.esquinas + 1;
                }
            });
        });
        if (this.us[0].esquinas == this.Tablero.length) return this.us[0].usuario;
        if (this.us[1].esquinas == this.Tablero.length) return this.us[1].usuario;
        this.us[0].esquinas = this.us[1].esquinas = 0;
        //validar esquinas inferiores

        this.esquinas_in.forEach(function(value) {
            temp.us.forEach(function(v, index, array) {
                if (v.usuario == temp.Tablero[value.x][value.y]) {
                    v.esquinas = v.esquinas + 1;
                }
            });
        });
        if (this.us[0].esquinas == this.Tablero.length) return this.us[0].usuario;
        if (this.us[1].esquinas == this.Tablero.length) return this.us[1].usuario;
        this.us[0].esquinas = this.us[1].esquinas = 0;

        return false;
    }
    usuario_actual() {
        return this.us[this.Turno_usuario].usuario;
    }


}