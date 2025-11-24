import { Entity, Column, PrimaryColumn, ManyToOne, JoinColumn, BaseEntity } from "typeorm";
import { TipoIdentificacion } from "./typeIdentity.model";

@Entity({ name: "MGM_PACIENTES" })
export class Paciente extends BaseEntity {
  @PrimaryColumn({ name: "ID_PACIENTE", type: "number" })
  idPaciente?: number;

  @Column({ name: "CODIGO_TIPO_IDENTIFICACION", type: "varchar2", length: 10 })
  codigoTipoIdentificacion: string;

  @Column({ name: "NUMERO_IDENTIFICACION", type: "varchar2", length: 13 })
  numeroIdentificacion: string;

  @Column({ name: "PRIMER_NOMBRE", type: "varchar2", length: 100 })
  primerNombre: string;

  @Column({ name: "SEGUNDO_NOMBRE", type: "varchar2", length: 100, nullable: true })
  segundoNombre?: string;

  @Column({ name: "PRIMER_APELLIDO", type: "varchar2", length: 100 })
  primerApellido: string;

  @Column({ name: "SEGUNDO_APELLIDO", type: "varchar2", length: 100, nullable: true })
  segundoApellido?: string;

  @Column({ name: "NOMBRE_COMPLETO", type: "varchar2", length: 200, nullable: true })
  nombreCompleto?: string;

  @Column({ name: "EMAIL", type: "varchar2", length: 200, nullable: true })
  email?: string;

  @Column({ name: "ESTADO", type: "char", length: 1, default: "A" })
  estado: string;

  @Column({ name: "FECHA_INGRESO", type: "date", default: () => "SYSDATE" })
  fechaIngreso: Date;

  @Column({ name: "USUARIO_INGRESO", type: "varchar2", length: 50, nullable: true })
  usuarioIngreso?: string;

  @Column({ name: "FECHA_MODIFICACION", type: "date", default: () => "SYSDATE" })
  fechaModificacion: Date;

  @Column({ name: "USUARIO_MODIFICACION", type: "varchar2", length: 50, nullable: true })
  usuarioModificacion?: string;

  @ManyToOne(() => TipoIdentificacion, tipo => tipo.pacientes)
  @JoinColumn({ name: "CODIGO_TIPO_IDENTIFICACION" })
  tipoIdentificacion: TipoIdentificacion;
}
