import { Entity, Column, PrimaryColumn, OneToMany, BaseEntity } from "typeorm";
import { Paciente } from "./paciente.model";

@Entity({ name: "DAF_TIPOS_IDENTIFICACION" })
export class TipoIdentificacion extends BaseEntity {
  @PrimaryColumn({ name: "CODIGO_TIPO_IDENTIFICACION", type: "varchar2", length: 10 })
  codigo: string;

  @Column({ name: "NOMBRE_TIPO_IDENTIFICACION", type: "varchar2", length: 100 })
  nombre: string;

  @Column({ name: "ESTADO", type: "char", length: 1, default: "A" })
  estado: string;

  @OneToMany(() => Paciente, paciente => paciente.tipoIdentificacion)
  pacientes: Paciente[];
}
