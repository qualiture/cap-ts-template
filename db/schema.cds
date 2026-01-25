using {managed} from '@sap/cds/common';

namespace my.namespace.cap_ts_template;

entity SomeEntity : managed {
    key ID    : UUID;
        name  : String(100);
        value : Integer;
}
