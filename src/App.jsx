import './App.css';

function App() {
  return (
    <>
      <div className="signboard_container">
        <h1 className="signboard_big-text">220FS + 100BYN</h1>
        <h3 className="signboard_small-text">
          ПРИВЕТСТВЕННЫЙ БОНУС ДЛЯ НОВИЧКОВ
        </h3>
      </div>
      <main className="main-info_container">
        <ul className="instruction">
          <li className="instruction_elem">
            <img
              className="instruction-elem_number"
              src="../number-1.svg"
            ></img>
            РЕГИСТРИРУЙСЯ И ВЕРИФИЦИРУЙСЯ НА GG.BY
          </li>
          <li className="instruction_elem">
            <img
              className="instruction-elem_number"
              src="../number-2.svg"
            ></img>
            ВНОСИ ДЕПОЗИТЫ
          </li>
          <li className="instruction_elem">
            <img
              className="instruction-elem_number"
              src="../number-3.svg"
            ></img>
            ПОЛУЧАЙ ПРИВЕТСТВЕННЫЕ БОНУСЫ
          </li>
        </ul>
        <button className="main-button">НАЧАТЬ ИГРАТЬ</button>
        <ul className="promotion-conditions">
          <li className="promotion-conditions_elem">
            <img className="promotion-elem_icon" src="../date.svg"></img>
            Даты проведения акции: с 00:00 20.08.2024 по 23:59 30.06.2025.
          </li>
          <li className="promotion-conditions_elem">
            <img
              className="promotion-elem_icon"
              src="../verification.svg"
            ></img>
            <p className="margin-0">
              Акция доступна только тем пользователям, которые прошли
              верификацию аккаунта на сайте{' '}
              <a className="link" href="">
                grandcasino.by
              </a>{' '}
              с 19.08.2024.
            </p>
          </li>
          <li className="promotion-conditions_elem">
            <img className="promotion-elem_icon" src="../payments.svg"></img>
            Сделайте ПЕРВЫЙ депозит на сумму от 20 BYN и получите ПЕРВЫЙ бонус –
            50 фриспинов в слот-игре Rise of Zeus от Belatra. В случае, если
            ПЕРВЫЙ депозит будет сделан не позже, чем в течение 72 часов после
            верификации, Вы также получите дополнительные 20 фриспинов в
            слот-игре Lucky Streak 3 от Endorphina. (Внимание! Если первый
            депозит будет менее 20 BYN, первый и последующие этапы бонуса будут
            недоступны).
          </li>
          <li className="promotion-conditions_elem">
            <img className="promotion-elem_icon" src="../payments.svg"></img>
            Сделайте ВТОРОЙ депозит на сумму от 40 BYN и получите ВТОРОЙ бонус –
            50 фриспинов в слот-игре Diamond Cats от Amatic (Внимание! Если
            второй депозит будет менее 40 BYN, второй и последующие этапы бонуса
            будут недоступны).
          </li>
          <li className="promotion-conditions_elem">
            <img className="promotion-elem_icon" src="../payments.svg"></img>
            Сделайте ТРЕТИЙ депозит на сумму от 50 BYN и получите ТРЕТИЙ бонус –
            100 BYN вейджер бонус (Внимание! Если третий депозит будет менее 50
            BYN, третий и последующие этапы бонуса будут недоступны).
          </li>
          <li className="promotion-conditions_elem">
            <img className="promotion-elem_icon" src="../payments.svg"></img>
            Сделайте ЧЕТВЕРТЫЙ депозит на сумму от 100 BYN и получите ЧЕТВЕРТЫЙ
            бонус – 100 фриспинов в слот-игре Big Bass Bonanza от Pragmatic Play
            (Внимание! Если четвертый депозит будет менее 100 BYN, четвертый
            этап бонуса будет недоступен).
          </li>
          <li className="promotion-conditions_elem">
            <img className="promotion-elem_icon" src="../payments.svg"></img>
            Клиент может вносить депозиты и на меньшую сумму, однако в этом
            случае приветственный бонус (этап бонуса) не будет предоставлен.
          </li>
        </ul>
        <div className="section_container">
          <h4 className="section_title">УСЛОВИЯ БЕСПЛАТНЫХ ВРАЩЕНИЙ</h4>
          <ul className="section_main">
            <li className="section-main_elem">
              Фриспины будут начислены после внесения депозита в течение 72
              часов
            </li>
            <li className="section-main_elem">
              Фриспины будут доступны после подтверждения в разделе «Бонусы» –
              «Бесплатные вращения» в личном кабинете.
            </li>
            <li className="section-main_elem">
              Фриспины будут действительны в течение 2 дней после начисления.
            </li>
            <li className="section-main_elem">
              Выигрыши, полученные в результате бесплатных вращений, не подлежат
              отыгрышу.
            </li>
            <li className="section-main_elem">
              Акция распространяется только на первые четыре депозита. Клиент
              может воспользоваться бонусом только один раз.
            </li>
          </ul>
        </div>
        <div className="section_container">
          <h4 className="section_title">УСЛОВИЯ ВЕЙДЖЕР БОНУСА</h4>
          <ul className="section_main">
            <li className="section-main_elem">Отыгрыш – X25.</li>
            <li className="section-main_elem">
              Максимальная сумма выплаты – 100 %.
            </li>
            <li className="section-main_elem">
              Отыгрыш доступен игроку в течение 2 дней после подтверждения.
            </li>
            <li className="section-main_elem">
              Бонус можно отыграть во всех слот-играх, кроме игр провайдеров
              Evoplay, Retro Gaming, Booming Games и игр Solar King, Solar
              Temple, Solar Queen провайдера Playson.
            </li>
            <li className="section-main_elem">
              Игры с функцией «Купи бонус», «Megaways» и настольные игры
              недоступны для отыгрыша.
            </li>
          </ul>
          <p className="section_extra">
            <span className="section-extra_highlight">Пример 1:</span> Вы
            сделали первый депозит 20 BYN в течение 72 часов после верификации
            аккаунта и получили 50 фриспинов в слот-игре Rise of Zeus от
            Belatra, а также 20 фриспинов в слот-игре Lucky Streak 3 от
            Endorphina. Далее Вы сделали второй депозит 40 BYN и получили 50
            фриспинов в слот-игре Diamond Cats от Amatic. Затем Вы сделали
            третий депозит на сумму 50 BYN и получили 100 BYN вейджер бонусом на
            все доступные игры. Сделав четвертый депозит на сумму 100 BYN, Вы
            получили 100 фриспинов в слот-игре Big Bass Bonanza от Pragmatic
            Play.
          </p>
          <p className="section_extra">
            <span className="section-extra_highlight">Пример 2:</span> с момента
            Вашей верификации прошло больше 72 часов, Вы сделали первый депозит
            20 BYN и получили 50 фриспинов в слот-игре Rise of Zeus от Belatra.
            Далее Вы сделали второй депозит 40 BYN и получили 50 фриспинов в
            слот-игре Diamond Cats от Amatic. Затем Вы сделали третий депозит на
            сумму 50 BYN и получили 100 BYN вейджер бонусом на все доступные
            игры. Сделав четвертый депозит на сумму 100 BYN, Вы получили 100
            фриспинов в слот-игре Big Bass Bonanza от Pragmatic Play.
          </p>
          <p className="section_extra">
            <span className="section-extra_highlight">Пример 3:</span> Вы
            сделали первый депозит 20 BYN в течение 72 часов после верификации
            аккаунта и получили 50 фриспинов в слот-игре Rise of Zeus от
            Belatra, а также 20 фриспинов в слот-игре Lucky Streak 3 от
            Endorphina. Далее Вы сделали второй депозит 30 BYN. Так как второй
            депозит менее 40 BYN (т.е. не выполнено условие получения бонуса за
            второй депозит), следующие этапы приветственного бонуса Вам
            недоступны.
          </p>
        </div>
        <div className="section_container">
          <h4 className="section_title">ОБЩИЕ ПОЛОЖЕНИЯ</h4>
          <ul className="section_main">
            <li className="section-main_elem">
              <p className="margin-0">
                Принимая участие в акции, клиент соглашается с ее условиями, а
                также с Правилами и положениями GrandCasino, опубликованными на
                сайте{' '}
                <a className="link" href="">
                  www.grandcasino.by
                </a>
                .
              </p>
            </li>
            <li className="section-main_elem">
              GrandСasino оставляет за собой право изменить правила бонусного
              предложения в любое время или отменить его без предварительного
              уведомления, а также исключить из участия в бонусном предложении.
            </li>
            <li className="section-main_elem">
              В случае возникновения спорной ситуации окончательное решение
              будет принято GrandСasino.
            </li>
            <li className="section-main_elem">
              В случае открытия повторного игрового аккаунта для получения
              бонуса, передачи другим лицам информации о своих логинах и/или
              паролях и доступа к своему игровому аккаунту, совершения иного
              нарушения Правил, GrandСasino имеет право отменить бонус, а также
              заблокировать такой игровой аккаунт.
            </li>
          </ul>
        </div>
      </main>
    </>
  );
}

export default App;
