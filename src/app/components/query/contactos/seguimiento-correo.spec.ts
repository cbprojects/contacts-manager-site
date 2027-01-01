import { of, throwError } from 'rxjs';
import { QContactoComponent } from './q-contacto.component';

describe('Seguimiento de campañas de correo', () => {
  let component: any;
  let post: jasmine.Spy;
  let messages: jasmine.SpyObj<any>;

  beforeEach(() => {
    component = Object.create(QContactoComponent.prototype);
    post = jasmine.createSpy('postREST').and.returnValue(of({ idSeguimiento: 1 }));
    messages = jasmine.createSpyObj('MessageService', ['clear', 'add']);
    component.restService = { postREST: post, postIdempotentREST: jasmine.createSpy('send') };
    component.objectModelInitializer = {
      getDataRequestContactoXEmpresaEmailDtoModel: () => ({}),
      getDataSeguimientoModel: () => ({})
    };
    component.messageService = messages;
    component.const = { urlEnviarEmailContacto: '/email', urlCrearSeguimiento: '/seguimiento', severity: ['', 'success', '', 'error'] };
    component.msg = { lbl_summary_succes: 'Éxito', lbl_summary_danger: 'Error' };
    component.empresa = { correo: 'empresa@example.com' };
  });

  it('registra cada contacto cuando la campaña fue aceptada', () => {
    component.restService.postIdempotentREST.and.returnValue(of({ exitoso: true, campaignId: 'camp-1', status: 'ACCEPTED' }));
    const contactos = [1, 2].map(id => ({ idContacto: id, procesoContacto: { value: 1 }, industria: { value: 2 } }));
    component.enviarRestEmail(contactos);
    expect(post).toHaveBeenCalledTimes(2);
    expect(post.calls.first().args[1].contactoTB.idContacto).toBe(1);
    expect(post.calls.mostRecent().args[1].contactoTB.idContacto).toBe(2);
    expect(post.calls.first().args[1].descripcion).toContain('camp-1');
    expect(post.calls.first().args[1].descripcion).toContain('Entrega no confirmada');
  });

  it('no registra seguimientos cuando la campaña no fue aceptada', () => {
    component.restService.postIdempotentREST.and.returnValue(of({ exitoso: false }));
    component.enviarRestEmail([{ idContacto: 1, procesoContacto: { value: 1 }, industria: { value: 2 } }]);
    expect(post).not.toHaveBeenCalled();
  });

  it('asocia cada identificador de notificación por índice y destinatario', () => {
    component.restService.postIdempotentREST.and.returnValue(of({ exitoso: true, campaignId: 'camp-1', status: 'ACCEPTED', notifications: [
      { index: 1, recipient: 'dos@example.com', notificationId: 'notif-2' },
      { index: 0, recipient: 'uno@example.com', notificationId: 'notif-1' }
    ] }));
    component.enviarRestEmail(['uno@example.com', 'dos@example.com'].map((correo, index) => ({ idContacto: index + 1, correoContacto: correo, procesoContacto: { value: 1 }, industria: { value: 2 } })));
    expect(post.calls.first().args[1].descripcion).toContain('notif-1');
    expect(post.calls.mostRecent().args[1].descripcion).toContain('notif-2');
  });

  it('avisa si un seguimiento no se puede guardar', () => {
    component.restService.postIdempotentREST.and.returnValue(of({ exitoso: true, campaignId: 'camp-1', status: 'ACCEPTED' }));
    post.and.returnValue(throwError(() => new Error('fallo')));
    component.enviarRestEmail([{ idContacto: 1, procesoContacto: { value: 1 }, industria: { value: 2 } }]);
    expect(messages.add).toHaveBeenCalledWith(jasmine.objectContaining({ severity: 'warn', summary: 'Seguimiento incompleto' }));
  });
});
